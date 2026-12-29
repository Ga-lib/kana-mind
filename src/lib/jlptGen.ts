// Builds JLPT-style tests: hand-written original questions (data/jlpt/tests.ts) plus questions
// generated from the level's vocabulary list, using the same traps the real exam uses.
import type { Level, TestLevel } from '../data'
import { BANKS, OFFICIAL_MINUTES } from '../data/jlpt/tests'
import { EXTRA } from '../data/jlpt/tests-extra'
import KANJI from '../data/jlpt/kanji.json'
import KANJI_WORDS from '../data/jlpt/kanji-words.json'
import { KANJI_EXAM } from '../data/jlpt/kanji-exam'
import { loadVocab, type Word } from './vocab'
import { hiraToKata, kataToHira, sample, shuffle } from './util'

export type Section = 'vocab' | 'grammar' | 'reading'
export interface TQ {
  id: string
  section: Section | 'kana' | 'kanji'
  part: string // e.g. 問題1
  instruction: string // Japanese instruction, as on the test paper
  instructionEn: string
  passage?: string
  prompt: string // __x__ = underlined
  options: string[]
  answer: number
  explain: string
  big?: boolean // show the prompt large (single word)
  key?: string // what a "practise the ones I missed" round rebuilds (kanji drill)
  say?: string // reading to play once the answer is shown
}

const INSTR = {
  read: ['＿＿のことばの読み方として最もよいものを、1・2・3・4から一つえらびなさい。', 'Choose the best reading for the underlined word.'],
  write: ['＿＿のことばを漢字で書くとき、最もよいものを、1・2・3・4から一つえらびなさい。', 'Choose the best way to write the underlined word in kanji.'],
  context: ['（　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。', 'Choose the best word for the blank.'],
  para: ['＿＿に意味が最も近いものを、1・2・3・4から一つえらびなさい。', 'Choose the option closest in meaning to the underlined part.'],
  usage: ['次のことばの使い方として最もよいものを、1・2・3・4から一つえらびなさい。', 'Choose the sentence that uses the word correctly.'],
  grammar: ['次の文の（　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。', 'Choose the best option for the blank.'],
  order: ['次の文の ★ に入る最もよいものを、1・2・3・4から一つえらびなさい。', 'Put the four pieces in order and choose the one that goes in the ★ space.'],
  cloze: ['次の文章を読んで、文章全体の内容を考えて、（１）から（３）の中に入る最もよいものを、1・2・3・4から一つえらびなさい。', 'Read the passage and choose the best option for each numbered blank.'],
  reading: ['次の文章を読んで、質問に答えなさい。答えは、1・2・3・4から最もよいものを一つえらびなさい。', 'Read the text and answer the questions.'],
  h2k: ['ひらがなを カタカナに すると、どれですか。', 'Which is the katakana spelling of this hiragana?'],
  k2h: ['カタカナを ひらがなに すると、どれですか。', 'Which is the hiragana spelling of this katakana?'],
} as const

// ---------- reading traps: long/short vowels, voicing, small っ, small ゃゅょ ----------
const O_ROW = 'おこそとのほもよろごぞどぼぽょ'
const U_ROW = 'うくすつぬふむゆるぐずづぶぷゅ'
const SMALL: Record<string, string> = { ゃ: 'や', ゅ: 'ゆ', ょ: 'よ', や: 'ゃ', ゆ: 'ゅ', よ: 'ょ' }
const VOICEABLE = 'かきくけこさしすせそたちつてとはひふへほ'
const VOICED = 'がぎぐげござじずぜぞだぢづでどばびぶべぼ'
const DOUBLE_BEFORE = 'かきくけこさしすせそたちつてとぱぴぷぺぽ'

function readingTraps(r: string): string[] {
  const c = [...r]
  const out = new Set<string>()
  const put = (s: string) => {
    if (s !== r && s.length >= 2 && !/っ$|^っ|^ん|っっ|^[ゃゅょ]/.test(s)) out.add(s)
  }
  for (let i = 0; i < c.length; i++) {
    const ch = c[i]
    const nx = c[i + 1]
    // long vowel: add or drop う after an o/u sound
    if ((O_ROW.includes(ch) || (U_ROW.includes(ch) && ch !== 'う')) && nx !== 'う' && i < c.length - 1) put([...c.slice(0, i + 1), 'う', ...c.slice(i + 1)].join(''))
    if (ch === 'う' && i > 0 && (O_ROW.includes(c[i - 1]) || U_ROW.includes(c[i - 1]))) put([...c.slice(0, i), ...c.slice(i + 1)].join(''))
    // voicing
    const v = VOICEABLE.indexOf(ch)
    if (v >= 0) put([...c.slice(0, i), VOICED[v], ...c.slice(i + 1)].join(''))
    const u = VOICED.indexOf(ch)
    if (u >= 0) put([...c.slice(0, i), VOICEABLE[u], ...c.slice(i + 1)].join(''))
    // small っ
    if (i > 0 && DOUBLE_BEFORE.includes(ch) && c[i - 1] !== 'っ' && c[i - 1] !== 'ん') put([...c.slice(0, i), 'っ', ...c.slice(i)].join(''))
    if (ch === 'っ') put([...c.slice(0, i), ...c.slice(i + 1)].join(''))
    // small/big ゃゅょ
    if (SMALL[ch] && i > 0) put([...c.slice(0, i), SMALL[ch], ...c.slice(i + 1)].join(''))
  }
  return [...out]
}

// ---------- kanji traps: swap one kanji for another with the same reading ----------
type K = { c: string; l: Level; on: string[]; kun: string[]; parts: [string, string][]; n: number; m: string }
const KANJI_LIST = KANJI as unknown as K[]
const N2 = new Set(KANJI_LIST.filter((k) => k.l === 'n2').map((k) => k.c))
// Mock tests stop at N3, so their kanji questions only use words written with N5–N3 kanji.
const KNOWN = new Set(KANJI_LIST.filter((k) => !N2.has(k.c)).map((k) => k.c))
/** N2 kanji are wrong options only when the question itself has one, so easier levels stay at their level. */
const fairFor = (asked: string) => {
  const n2 = [...asked].some((c) => N2.has(c))
  return (alt: string) => n2 || !N2.has(alt)
}
const byReading = new Map<string, string[]>()
for (const k of KANJI_LIST) {
  for (const r of k.on.map(kataToHira)) byReading.set(r, [...(byReading.get(r) ?? []), k.c])
}
const readingsOf = new Map(KANJI_LIST.map((k) => [k.c, k.on.map(kataToHira)]))

function kanjiTraps(word: string, real: Set<string>, fair = fairFor(word)): string[] {
  const chars = [...word]
  const out = new Set<string>()
  chars.forEach((ch, i) => {
    for (const r of readingsOf.get(ch) ?? []) {
      for (const alt of byReading.get(r) ?? []) {
        if (alt === ch || !fair(alt)) continue
        const cand = [...chars.slice(0, i), alt, ...chars.slice(i + 1)].join('')
        if (!real.has(cand)) out.add(cand)
      }
    }
  })
  return shuffle([...out])
}

const isKanji = (ch: string) => /[一-鿿]/.test(ch)
const usable = (w: Word) =>
  w.hasKanji &&
  !/[～〜・;；()（）\s]/.test(w.word) &&
  /^[ぁ-ゖー]+$/.test(w.reading) &&
  // Single-kanji words often have several common readings (上 うえ/かみ, 私 わたし/わたくし), so leave them out.
  w.reading.length >= 2 && w.reading.length <= 7 && [...w.word].length >= 2 && [...w.word].length <= 4 &&
  [...w.word].filter(isKanji).every((ch) => KNOWN.has(ch))

const short = (m: string) => m.split(/[;,]/).slice(0, 2).join(',').trim()

function mc(correct: string, wrong: string[]): { options: string[]; answer: number } {
  const options = shuffle([correct, ...wrong.slice(0, 3)])
  return { options, answer: options.indexOf(correct) }
}

let uid = 0
const nid = (p: string) => `${p}-${++uid}`

async function readingQs(level: TestLevel, n: number): Promise<TQ[]> {
  const words = (await loadVocab(level)).filter(usable)
  const all = words.map((w) => w.reading)
  const out: TQ[] = []
  for (const w of shuffle(words)) {
    if (out.length >= n) break
    let traps = shuffle(readingTraps(w.reading)).filter((t) => t !== w.reading)
    if (traps.length < 3) traps = [...traps, ...sample(all.filter((r) => r !== w.reading && r.length === w.reading.length), 3)]
    if (new Set(traps.slice(0, 3)).size < 3) continue
    out.push({
      id: nid('read'), section: 'vocab', part: '問題1', instruction: INSTR.read[0], instructionEn: INSTR.read[1],
      prompt: `__${w.word}__`, big: true, ...mc(w.reading, traps),
      explain: `${w.word} is read ${w.reading} (${w.romaji}): ${short(w.meaning)}.`,
    })
  }
  return out
}

async function writingQs(level: TestLevel, n: number): Promise<TQ[]> {
  const words = (await loadVocab(level)).filter(usable).filter((w) => [...w.word].some(isKanji))
  const real = new Set([...(await loadVocab('n5')), ...(await loadVocab('n4')), ...(await loadVocab('n3'))].map((w) => w.word))
  const out: TQ[] = []
  for (const w of shuffle(words)) {
    if (out.length >= n) break
    const traps = kanjiTraps(w.word, real)
    if (traps.length < 3) continue
    out.push({
      id: nid('write'), section: 'vocab', part: '問題2', instruction: INSTR.write[0], instructionEn: INSTR.write[1],
      prompt: `__${w.reading}__`, big: true, ...mc(w.word, traps),
      explain: `${w.reading} is written ${w.word}: ${short(w.meaning)}. The other options use a kanji with the same sound.`,
    })
  }
  return out
}

// Real-exam question counts per part. Each test draws this many from the (original + extra) pool,
// so every mock test is a different mix. Reading and 文章の文法 are counted in passages.
const COUNTS: Record<TestLevel, { context: number; para: number; usage: number; grammar: number; order: number; cloze: number; reading: number }> = {
  n5: { context: 6, para: 3, usage: 0, grammar: 9, order: 4, cloze: 1, reading: 3 },
  n4: { context: 8, para: 4, usage: 4, grammar: 13, order: 4, cloze: 1, reading: 3 },
  n3: { context: 11, para: 5, usage: 5, grammar: 13, order: 5, cloze: 1, reading: 4 },
}

function pool(level: TestLevel) {
  const a = BANKS[level]
  const x = EXTRA[level]
  return {
    context: [...a.context, ...x.context],
    paraphrase: [...a.paraphrase, ...x.paraphrase],
    usage: [...a.usage, ...x.usage],
    grammar: [...a.grammar, ...x.grammar],
    order: [...a.order, ...x.order],
    reading: [...a.reading, ...x.reading],
    cloze: x.cloze,
  }
}

/** Sizes of each question pool, for showing how many questions exist. */
export function poolSize(level: TestLevel): number {
  const p = pool(level)
  return p.context.length + p.paraphrase.length + p.usage.length + p.grammar.length + p.order.length +
    [...p.reading, ...p.cloze].reduce((n, x) => n + x.qs.length, 0)
}

function bankQs(level: TestLevel, section: Section): TQ[] {
  const b = pool(level)
  const n = COUNTS[level]
  const out: TQ[] = []
  if (section === 'vocab') {
    sample(b.context, n.context).forEach((q) => out.push({ id: nid('ctx'), section, part: '問題3', instruction: INSTR.context[0], instructionEn: INSTR.context[1], prompt: q.s, ...mc(q.o[0], q.o.slice(1)), explain: q.e }))
    sample(b.paraphrase, n.para).forEach((q) => out.push({ id: nid('para'), section, part: '問題4', instruction: INSTR.para[0], instructionEn: INSTR.para[1], prompt: q.s, ...mc(q.o[0], q.o.slice(1)), explain: q.e }))
    sample(b.usage, n.usage).forEach((q) => out.push({ id: nid('use'), section, part: '問題5', instruction: INSTR.usage[0], instructionEn: INSTR.usage[1], prompt: q.w, big: true, ...mc(q.o[0], q.o.slice(1)), explain: q.e }))
  }
  if (section === 'grammar') {
    sample(b.grammar, n.grammar).forEach((q) => out.push({ id: nid('gram'), section, part: '問題1', instruction: INSTR.grammar[0], instructionEn: INSTR.grammar[1], prompt: q.s, ...mc(q.o[0], q.o.slice(1)), explain: q.e }))
    sample(b.order, n.order).forEach((q) => {
      const options = shuffle(q.parts)
      out.push({ id: nid('order'), section, part: '問題2', instruction: INSTR.order[0], instructionEn: INSTR.order[1], prompt: q.s, options, answer: options.indexOf(q.parts[q.star]), explain: `Full sentence: ${q.e}` })
    })
    sample(b.cloze, n.cloze).forEach((p) =>
      p.qs.forEach((q) => out.push({ id: nid('cloze'), section, part: '問題3', instruction: INSTR.cloze[0], instructionEn: INSTR.cloze[1], passage: p.text, prompt: q.s, ...mc(q.o[0], q.o.slice(1)), explain: q.e })),
    )
  }
  if (section === 'reading') {
    sample(b.reading, n.reading).forEach((p) =>
      p.qs.forEach((q) => out.push({ id: nid('read'), section, part: '問題4', instruction: INSTR.reading[0], instructionEn: INSTR.reading[1], passage: p.text, prompt: q.s, ...mc(q.o[0], q.o.slice(1)), explain: q.e })),
    )
  }
  return out
}

const GEN_COUNT: Record<TestLevel, [number, number]> = { n5: [7, 5], n4: [7, 5], n3: [8, 6] }

export type TestKind = 'full' | Section
export async function buildTest(level: TestLevel, kind: TestKind): Promise<TQ[]> {
  uid = 0
  const parts: TQ[] = []
  if (kind === 'full' || kind === 'vocab') {
    const [r, w] = GEN_COUNT[level]
    parts.push(...(await readingQs(level, r)), ...(await writingQs(level, w)), ...bankQs(level, 'vocab'))
  }
  if (kind === 'full' || kind === 'grammar') parts.push(...bankQs(level, 'grammar'))
  if (kind === 'full' || kind === 'reading') parts.push(...bankQs(level, 'reading'))
  return parts
}

export function officialMinutes(level: TestLevel, kind: TestKind): number {
  const m = OFFICIAL_MINUTES[level]
  if (kind === 'vocab') return m.vocab
  if (kind === 'full') return m.vocab + m.grammarReading
  // grammar and reading share one official block; split it in proportion for single-section practice
  return kind === 'grammar' ? Math.round(m.grammarReading * 0.45) : Math.round(m.grammarReading * 0.55)
}

// ---------- hiragana ⇄ katakana conversion ----------
const KATA_LOOK: Record<string, string[]> = {
  シ: ['ツ'], ツ: ['シ'], ソ: ['ン'], ン: ['ソ'], ク: ['ケ', 'タ'], ケ: ['ク'], タ: ['ク', 'ヌ'], ノ: ['メ'], メ: ['ノ'],
  ワ: ['ウ', 'フ'], ウ: ['ワ'], フ: ['ワ'], チ: ['テ'], テ: ['チ'], ル: ['レ'], レ: ['ル'], コ: ['ユ', 'ロ'], ユ: ['コ'], ロ: ['コ'],
  ア: ['マ'], マ: ['ア'], ス: ['ヌ'], ヌ: ['ス'], エ: ['ユ'], ナ: ['メ'], ラ: ['ヲ'], ヲ: ['ラ'], ホ: ['ネ'], ネ: ['ホ'],
}
const HIRA_LOOK: Record<string, string[]> = {
  ぬ: ['め'], め: ['ぬ', 'の'], ね: ['れ', 'わ'], れ: ['ね', 'わ'], わ: ['ね', 'れ'], る: ['ろ'], ろ: ['る'], さ: ['ち', 'き'], ち: ['さ'],
  は: ['ほ', 'け'], ほ: ['は'], い: ['り'], り: ['い'], あ: ['お'], お: ['あ'], き: ['さ'], こ: ['に'], に: ['こ'], う: ['ら'], ら: ['う'],
  し: ['つ'], つ: ['し'], そ: ['て'], て: ['そ'], ま: ['よ'], よ: ['ま'],
}

function kanaTraps(s: string, look: Record<string, string[]>, longMark: boolean): string[] {
  const c = [...s]
  const out = new Set<string>()
  const put = (x: string) => {
    if (x !== s && x.length >= 2) out.add(x)
  }
  c.forEach((ch, i) => {
    for (const alt of look[ch] ?? []) put([...c.slice(0, i), alt, ...c.slice(i + 1)].join(''))
    if (ch === 'ー') put([...c.slice(0, i), ...c.slice(i + 1)].join(''))
    if (ch === 'ッ' || ch === 'っ') put([...c.slice(0, i), ...c.slice(i + 1)].join(''))
  })
  if (longMark && !s.includes('ー') && c.length >= 2) put([...c.slice(0, -1), c[c.length - 1], 'ー'].join(''))
  return shuffle([...out])
}

export async function buildKana(levels: Level[], direction: 'h2k' | 'k2h' | 'mix', count: number): Promise<TQ[]> {
  uid = 0
  const words = (await Promise.all(levels.map(loadVocab))).flat()
  const pool = words.filter((w) => /^[ぁ-ゖァ-ヶー]+$/.test(w.word) && w.word.length >= 2 && w.word.length <= 8)
  const out: TQ[] = []
  for (const w of shuffle(pool)) {
    if (out.length >= count) break
    const dir = direction === 'mix' ? (Math.random() < 0.5 ? 'h2k' : 'k2h') : direction
    const hira = kataToHira(w.word)
    const kata = hiraToKata(hira)
    const [promptText, answer, look] = dir === 'h2k' ? [hira, kata, KATA_LOOK] : [kata, hira, HIRA_LOOK]
    const traps = kanaTraps(answer, look, dir === 'h2k')
    if (traps.length < 3) continue
    out.push({
      id: nid('kana'), section: 'kana', part: dir === 'h2k' ? 'ひらがな → カタカナ' : 'カタカナ → ひらがな',
      instruction: INSTR[dir][0], instructionEn: INSTR[dir][1], prompt: promptText, big: true, ...mc(answer, traps),
      explain: `${promptText} → ${answer} (${w.romaji}): ${short(w.meaning)}.`,
    })
  }
  return out
}

// ---------- kanji ⇄ hiragana drill: every N5–N2 kanji, one question each ----------
type KW = [string, [string, string, string][]] // kanji, [word, reading, meaning][]
const KW_BY_LEVEL = KANJI_WORDS as unknown as Record<Level, KW[]>
const K_INFO = new Map(KANJI_LIST.map((k) => [k.c, k]))
const HOMO = (KANJI_WORDS as unknown as { homo: Record<string, string> }).homo
const ALL_WORDS = new Set(Object.values(HOMO).flatMap((x) => x.split('|')))
// Another way to write this same reading? Then it can't be a wrong option.
const sameSound = (reading: string, form: string) => (HOMO[reading] ?? '').split('|').includes(form)
const byPart = new Map<string, string[]>()
for (const k of KANJI_LIST) for (const [p] of k.parts ?? []) byPart.set(p, [...(byPart.get(p) ?? []), k.c])

export const KANJI_SET_SIZE = 20
export const kanjiOfLevel = (level: Level) => KW_BY_LEVEL[level].map(([c]) => c)
export function kanjiSets(level: Level): string[][] {
  const all = kanjiOfLevel(level)
  const out: string[][] = []
  for (let i = 0; i < all.length; i += KANJI_SET_SIZE) out.push(all.slice(i, i + KANJI_SET_SIZE))
  return out
}
export const kanjiExamCount = (level: Level) => KANJI_EXAM[level].length

// Kanji that look like k: they share a building block. Closest stroke count first.
function lookAlikes(k: string): string[] {
  const me = K_INFO.get(k)
  const fair = fairFor(k)
  if (!me) return []
  const set = new Set<string>()
  for (const [p] of me.parts ?? []) for (const c of byPart.get(p) ?? []) if (c !== k && fair(c)) set.add(c)
  return [...set].sort((a, b) => Math.abs((K_INFO.get(a)?.n ?? 0) - me.n) - Math.abs((K_INFO.get(b)?.n ?? 0) - me.n)).slice(0, 8)
}

function writeTraps(k: string, word: string, reading: string): string[] {
  const chars = [...word]
  const at = chars.indexOf(k)
  const swap = (alt: string) => [...chars.slice(0, at), alt, ...chars.slice(at + 1)].join('')
  const ok = (x: string) => x !== word && !sameSound(reading, x)
  const fair = fairFor(k)
  const out = new Set<string>()
  // 1. a kanji that looks the same, 2. a kanji with the same sound, 3. wrong okurigana
  for (const alt of shuffle(lookAlikes(k)).slice(0, 2)) if (ok(swap(alt))) out.add(swap(alt))
  for (const t of kanjiTraps(word, ALL_WORDS, fair).slice(0, 2)) if (ok(t)) out.add(t)
  for (const kun of K_INFO.get(k)?.kun ?? []) {
    const m = kun.match(/^([ぁ-ゖ]+)\(([ぁ-ゖ]+)\)$/)
    // 必ず → 必らず, 助ける → 助すける: one kana of the stem moved out of the kanji
    if (m && m[1].length >= 2 && word.startsWith(k + m[2])) {
      const t = k + m[1].slice(-1) + word.slice(1)
      if (ok(t)) out.add(t)
    }
  }
  // Fill up with any kanji of a similar size from the same level.
  const same = KANJI_LIST.filter((x) => x.c !== k && fair(x.c) && Math.abs(x.n - (K_INFO.get(k)?.n ?? 0)) <= 2)
  for (const x of shuffle(same)) {
    if (out.size >= 6) break
    if (ok(swap(x.c))) out.add(swap(x.c))
  }
  return shuffle([...out])
}

const kanaReadings = (k: string) => {
  const i = K_INFO.get(k)
  if (!i) return []
  return [...i.on.map(kataToHira), ...i.kun.map((x) => x.replace(/[()\-.]/g, ''))].filter((x) => /^[ぁ-ゖ]+$/.test(x))
}

function readTraps(word: string, reading: string, level: Level): string[] {
  const out = shuffle(readingTraps(reading))
  // A one-kanji word: its kanji's other readings (川 かわ → せん) and a look-alike's reading are the real traps.
  // Kanji + okurigana (待つ): a look-alike kanji's reading with the same ending (持つ もつ) is what the exam uses.
  const k = [...word][0]
  const rest = word.slice(k.length)
  if (rest && /^[ぁ-ゖ]+$/.test(rest)) {
    const alts = shuffle(lookAlikes(k)).flatMap((c) =>
      (K_INFO.get(c)?.kun ?? []).map((x) => x.match(/^([ぁ-ゖ]+)\(([ぁ-ゖ]+)\)$/)).filter((m) => m && m[2] === rest).map((m) => m![1] + rest),
    )
    for (const r of alts) if (r !== reading && !out.slice(0, 2).includes(r)) out.splice(Math.min(1, out.length), 0, r)
  }
  if ([...word].length === 1 && out.length < 3) {
    for (const r of shuffle([...kanaReadings(word), ...lookAlikes(word).slice(0, 3).flatMap((c) => kanaReadings(c).slice(0, 1))])) {
      if (out.length >= 3) break
      if (r !== reading && r.length >= 2 && !out.includes(r)) out.push(r)
    }
  }
  if (out.length < 3) {
    const len = reading.length
    const others = shuffle(KW_BY_LEVEL[level].flatMap(([, ws]) => ws.map((w) => w[1])).filter((r) => r !== reading && Math.abs(r.length - len) <= 1))
    for (const r of others) {
      if (out.length >= 3) break
      if (!out.includes(r)) out.push(r)
    }
  }
  return out
}

const kanjiNote = (k: string) => {
  const i = K_INFO.get(k)
  if (!i) return ''
  const on = i.on.filter((x) => x.length <= 3).slice(0, 2).join('・')
  const kun = [...new Set(i.kun.map((x) => x.replace(/[().-]/g, '')))].slice(0, 3).join('・')
  return ` ${k} (${i.m.split(',')[0]}): ${[on && 'on ' + on, kun && 'kun ' + kun].filter(Boolean).join(', ')}.`
}

export type KanjiDir = 'read' | 'write' | 'mix'
export type KanjiPick = { type: 'all' } | { type: 'set'; index: number } | { type: 'exam' } | { type: 'keys'; keys: string[] }

export function buildKanjiDrill(level: Level, dir: KanjiDir, pick: KanjiPick): TQ[] {
  uid = 0
  const want = (d: 'r' | 'w') => dir === 'mix' || (dir === 'read') === (d === 'r')
  const out: TQ[] = []
  const exam = KANJI_EXAM[level]
  const examQ = (i: number): TQ => {
    const [d, s, o, e] = exam[i]
    const hira = d === 'w' ? s.match(/__(.+?)__/)?.[1] : o[0]
    return {
      id: nid('kx'), key: `e:${i}`, section: 'kanji', part: d === 'r' ? '問題1 漢字読み' : '問題2 表記',
      instruction: INSTR[d === 'r' ? 'read' : 'write'][0], instructionEn: INSTR[d === 'r' ? 'read' : 'write'][1],
      prompt: s, ...mc(o[0], o.slice(1)), explain: e, say: hira,
    }
  }
  const kanjiQ = (k: string, forced?: 'r' | 'w'): TQ | null => {
    const words = KW_BY_LEVEL[level].find(([c]) => c === k)?.[1] ?? []
    // Real words of two or more characters first; a bare single kanji only when there's nothing else.
    const ordered = [...shuffle(words.filter(([w]) => [...w].length > 1)), ...shuffle(words.filter(([w]) => [...w].length === 1))]
    for (const [w, r, m] of ordered) {
      const d = forced ?? (dir === 'mix' ? (Math.random() < 0.5 ? 'r' : 'w') : dir === 'read' ? 'r' : 'w')
      const traps = d === 'r' ? readTraps(w, r, level) : writeTraps(k, w, r)
      if (new Set(traps.slice(0, 3)).size < 3) continue
      return {
        id: nid('k'), key: `k:${k}`, section: 'kanji', part: d === 'r' ? '問題1 漢字読み' : '問題2 表記',
        instruction: INSTR[d === 'r' ? 'read' : 'write'][0], instructionEn: INSTR[d === 'r' ? 'read' : 'write'][1],
        prompt: `__${d === 'r' ? w : r}__`, big: true, ...mc(d === 'r' ? r : w, traps), say: r,
        explain: `${w} is read ${r}: ${m}.` + kanjiNote(k),
      }
    }
    return null
  }

  if (pick.type === 'exam') {
    exam.forEach(([d], i) => want(d) && out.push(examQ(i)))
    return shuffle(out)
  }
  const keys =
    pick.type === 'keys' ? pick.keys : (pick.type === 'all' ? kanjiOfLevel(level) : kanjiSets(level)[pick.index] ?? []).map((k) => `k:${k}`)
  for (const key of shuffle(keys)) {
    if (key.startsWith('e:')) {
      out.push(examQ(+key.slice(2)))
      continue
    }
    const q = kanjiQ(key.slice(2)) ?? kanjiQ(key.slice(2), 'r') ?? kanjiQ(key.slice(2), 'w')
    if (q) out.push(q)
  }
  return out
}
