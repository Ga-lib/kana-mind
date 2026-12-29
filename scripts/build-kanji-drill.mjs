// Builds src/data/jlpt/kanji-words.json: for every JLPT N5–N2 kanji, up to 8 practice words that
// contain it, taken from the JLPT word lists (and, when a list has none, from the kanji's own
// KANJIDIC examples). Words only use kanji from the same level or easier ones, so an N5 learner
// never meets an N3 kanji in an N5 drill.
// Run: node scripts/build-kanji-drill.mjs
import fs from 'fs'
import { N2_WORDS } from './n2-words.mjs'

const LV = { n5: 0, n4: 1, n3: 2, n2: 3 }
const K = JSON.parse(fs.readFileSync('src/data/jlpt/kanji.json', 'utf8'))
const kLevel = new Map(K.map((k) => [k.c, LV[k.l]]))
const isKanji = (c) => /[一-鿿々]/.test(c) && c !== '々'
const kanjiOf = (w) => [...w].filter(isKanji)

// Word list rows: [word, reading, meaning, art]. Rows can hold variants ("川; 河") and notes ("べんきょう (する)").
const words = []
for (const [l, n] of Object.entries(LV)) {
  for (const [w, r, m] of JSON.parse(fs.readFileSync(`src/data/jlpt/vocab-${l}.json`, 'utf8'))) {
    let reading = r.replace(/\s*[(（].*?[)）]\s*/g, '').trim()
    // Some rows give 招待 as しょうたいする: drop the する the written form doesn't have.
    if (reading.endsWith('する') && !w.endsWith('する')) reading = reading.slice(0, -2)
    if (!/^[ぁ-ゖー]+$/.test(reading)) continue
    for (const variant of w.split(/[;；]/).map((s) => s.trim())) {
      if (!variant || /[～〜・()（）\s]/.test(variant)) continue
      if (!kanjiOf(variant).length) continue
      words.push({ w: variant, r: reading, m: m.split(/[;,]/).slice(0, 2).join(',').trim(), l: n, src: 0 })
    }
  }
}
for (const k of K) {
  for (const e of k.ex ?? []) {
    if (!/^[ぁ-ゖー]+$/.test(e.r) || /[～〜・()（）\s]/.test(e.w)) continue
    const r = e.r.endsWith('する') && !e.w.endsWith('する') ? e.r.slice(0, -2) : e.r
    words.push({ w: e.w, r, m: e.m.split(/[;,]/).slice(0, 2).join(',').trim(), l: LV[k.l], src: 1 })
  }
}

// Written forms that have more than one reading in the lists (上手 じょうず/うわて) are ambiguous as questions.
// Counted without the N2 list for N5–N3, so adding a level never changes the easier drills.
const countReadings = (list) => {
  const m = new Map()
  for (const w of list) m.set(w.w, new Set([...(m.get(w.w) ?? []), w.r]))
  return m
}
const upTo = { n3: words.filter((w) => w.l < LV.n2), n2: words }
const readings = { n3: countReadings(upTo.n3), n2: countReadings(upTo.n2) }

// Written forms whose common reading differs from the listed one (一月 is usually いちがつ, the list has ひとつき).
const SKIP = new Set(['一月', '一時', '人気', '上手', '下手', '今日', '明日', '昨日', '一日', '大事', '生物', '最中', '大家', '心中', '色紙', '風車', '市場'])
// The same for words that only come up at N2 (紅葉 もみじ/こうよう, 退ける どける/しりぞける).
const SKIP_N2 = new Set(['一昨日', '紅葉', '故郷', '退ける', '留まる', '解く', '脅かす', '堪える', '殿', '灯', '硬', '異', '接ぐ', '大分', '斜', '何分', '日日', '刷る'])
// Hand-picked words for kanji the lists only give with two readings (魚 さかな/うお) or not at all.
const EXTRA = {
  魚: [['金魚', 'きんぎょ', 'goldfish'], ['魚屋', 'さかなや', 'fish shop']],
  側: [['右側', 'みぎがわ', 'right side'], ['左側', 'ひだりがわ', 'left side'], ['両側', 'りょうがわ', 'both sides']],
  打: [['打つ', 'うつ', 'to hit'], ['打ち合わせ', 'うちあわせ', 'business meeting']],
  末: [['週末', 'しゅうまつ', 'weekend'], ['年末', 'ねんまつ', 'end of the year'], ['月末', 'げつまつ', 'end of the month']],
  富: [['豊富', 'ほうふ', 'plenty, rich in'], ['富士山', 'ふじさん', 'Mount Fuji']],
  船: [['船', 'ふね', 'ship, boat'], ['風船', 'ふうせん', 'balloon']],
  浮: [['浮く', 'うく', 'to float'], ['浮かぶ', 'うかぶ', 'to float, to come to mind']],
  雑: [['雑誌', 'ざっし', 'magazine'], ['複雑', 'ふくざつ', 'complicated'], ['混雑', 'こんざつ', 'crowded']],
  幾: [['幾つ', 'いくつ', 'how many'], ['幾ら', 'いくら', 'how much']],
}

const out = { n5: [], n4: [], n3: [], n2: [] }
const missing = []
for (const k of K) {
  const L = LV[k.l]
  const seen = new Set()
  const set = k.l === 'n2' ? 'n2' : 'n3'
  const cands = upTo[set]
    .filter((w) => w.w.includes(k.c) && kanjiOf(w.w).every((c) => kLevel.has(c) && kLevel.get(c) <= L) && readings[set].get(w.w).size === 1 && !SKIP.has(w.w) && !(set === 'n2' && SKIP_N2.has(w.w)))
    .filter((w) => (seen.has(w.w) ? false : (seen.add(w.w), true)))
    .map((w) => {
      const len = [...w.w].length
      // Prefer: from the word lists, at this level, 2–4 characters, more than one character.
      const score = w.src * 10 + Math.abs(w.l - L) * 3 + (len === 1 ? 4 : 0) + (len > 4 ? 3 : 0) + (w.r.length > 7 ? 2 : 0)
      return { ...w, score }
    })
    .sort((a, b) => a.score - b.score)
    .slice(0, 8)
    .map((w) => [w.w, w.r, w.m])
  for (const e of N2_WORDS[k.c] ?? []) if (!cands.some((w) => w[0] === e[0])) cands.push(e)
  for (const e of EXTRA[k.c] ?? []) if (!cands.some((w) => w[0] === e[0])) cands.unshift(e)
  if (!cands.length) missing.push(k.c)
  out[k.l].push([k.c, cands])
}

// Every known way to write each reading, so a wrong option is never also right (日 when the answer is 火 ひ).
const homo = {}
const addHomo = (r, w) => (homo[r] = [...new Set([...(homo[r] ?? []), w])])
for (const w of words) addHomo(w.r, w.w)
for (const w of Object.values(N2_WORDS).flat()) addHomo(w[1], w[0])
for (const k of K) {
  for (const r of [...k.on.map((x) => x.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))), ...k.kun.map((x) => x.replace(/[().-]/g, ''))]) {
    if (/^[ぁ-ゖ]+$/.test(r)) addHomo(r, k.c)
  }
}
fs.writeFileSync('src/data/jlpt/kanji-words.json', JSON.stringify({ ...out, homo: Object.fromEntries(Object.entries(homo).map(([r, ws]) => [r, ws.join('|')])) }))
for (const l of Object.keys(out)) console.log(l, out[l].length, 'kanji,', out[l].reduce((s, [, ws]) => s + ws.length, 0), 'words')
console.log('kanji with no word:', missing.join('') || 'none')
