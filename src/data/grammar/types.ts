// Grammar points, written for this site (explanations, examples and questions are original).
// The list of points follows the usual JLPT syllabus and the N3 textbooks' contents pages.
export interface GPoint {
  p: string // pattern, e.g. 〜ようにする
  f: string // how it connects: V-dict / V-ない + ようにする
  m: string // meaning in one line
  n?: string // usage notes, and how it differs from similar points
  ex: [string, string][] // [Japanese, English]
  // 問題2-style fill-in: sentence with （　）, options with the correct one first, why
  q: [string, string[], string]
  // 問題3-style ★ ordering: sentence with ＃ where the four blanks go, the four parts in the right order, ★ position (0–3)
  o?: [string, string[], number]
}
export interface GGroup {
  t: string // group title
  d?: string // what the group's points have in common / how to tell them apart
  pts: GPoint[]
}
