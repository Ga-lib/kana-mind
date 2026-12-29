import type { Level } from '../data'
import { kataToHira, toRomaji } from '../data/kanji'
import { hiraToKata } from './util'

export interface Word {
  id: string
  word: string // as usually written (kanji, kana or katakana)
  reading: string // as given by the list (hiragana, or katakana for loanwords)
  hiragana: string
  katakana: string
  romaji: string
  meaning: string
  hasKanji: boolean
  art: string
  level: Level
}

const cache = new Map<Level, Promise<Word[]>>()
const loaders: Record<Level, () => Promise<{ default: unknown }>> = {
  n5: () => import('../data/jlpt/vocab-n5.json'),
  n4: () => import('../data/jlpt/vocab-n4.json'),
  n3: () => import('../data/jlpt/vocab-n3.json'),
  n2: () => import('../data/jlpt/vocab-n2.json'),
}

type Row = [string, string, string, string]
const toWord = (level: Level, id: string, [word, reading, meaning, art]: Row): Word => {
  const hira = kataToHira(reading)
  return {
    id, word, reading, meaning, art, level,
    hiragana: hira,
    katakana: hiraToKata(hira),
    romaji: toRomaji(hira.replace(/[～〜]/g, '')),
    hasKanji: /[一-鿿]/.test(word),
  }
}

// Loaded per level, on demand, as separate chunks.
export function loadVocab(level: Level): Promise<Word[]> {
  if (!cache.has(level)) {
    cache.set(
      level,
      loaders[level]().then((m) => (m.default as Row[]).map((row, i) => toWord(level, `${level}-${i}`, row))),
    )
  }
  return cache.get(level)!
}

/** Words taught in the N2 kanji book: those on the JLPT lists above, plus the ones the lists don't have. */
let bookWords: Promise<Word[]> | null = null
export function loadBookWords(): Promise<Word[]> {
  return (bookWords ??= Promise.all([import('../data/jlpt/book.json'), ...(['n5', 'n4', 'n3', 'n2'] as Level[]).map(loadVocab)]).then(([m, ...lists]) => {
    const book = m.default as unknown as { words: string[]; extra: [string, string, string][] }
    const want = new Set(book.words)
    const seen = new Set<string>()
    const listed = lists.flat().filter((w) => want.has(w.word) && !seen.has(w.word) && seen.add(w.word))
    const extra = book.extra.map(([w, r, meaning], i) => toWord('n2', `book-${i}`, [w, r, meaning, '']))
    return [...extra, ...listed]
  }))
}
