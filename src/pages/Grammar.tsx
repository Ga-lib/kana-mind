import { useMemo, useState } from 'react'
import type { Level } from '../data'
import { GRAMMAR, type GGroup, type GPoint } from '../data/grammar'
import { ExamRunner } from '../components/JlptTests'
import { TimerFields, type TimerSettings } from '../components/ExamTimer'
import type { TQ } from '../lib/jlptGen'
import { speak } from '../lib/speech'
import { shuffle } from '../lib/util'
import Icon from '../components/Icon'

const LEVELS: Level[] = ['n5', 'n4', 'n3']
const FILL = ['次の文の（　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。', 'Choose the best grammar form for the blank.']
const ORDER = ['次の文の ★ に入る最もよいものを、1・2・3・4から一つえらびなさい。', 'Put the four pieces in order and choose the one that goes in the ★ space.']

let uid = 0
function questionsFor(points: GPoint[]): TQ[] {
  const out: TQ[] = []
  for (const pt of points) {
    const [s, o, e] = pt.q
    const opts = shuffle(o)
    out.push({
      id: `g${++uid}`, section: 'grammar', part: '問題1 文法形式の判断', instruction: FILL[0], instructionEn: FILL[1],
      prompt: s, options: opts, answer: opts.indexOf(o[0]), explain: `${pt.p}: ${e}`,
    })
    if (pt.o) {
      const [os, parts, star] = pt.o
      const blanks = parts.map((_, i) => (i === star ? '★' : '＿＿')).join(' ')
      const shuffled = shuffle(parts)
      out.push({
        id: `g${++uid}`, section: 'grammar', part: '問題2 文の組み立て', instruction: ORDER[0], instructionEn: ORDER[1],
        prompt: os.replace('＃', ` ${blanks} `), options: shuffled, answer: shuffled.indexOf(parts[star]),
        explain: `${os.replace('＃', parts.join(''))}（${pt.p}）`,
      })
    }
  }
  return out
}

// Best score per group, kept in this browser only.
const BEST_KEY = 'kanamind:grammar-best'
function readBest(): Record<string, number> {
  try {
    const v = JSON.parse(localStorage.getItem(BEST_KEY) ?? '{}')
    return v && typeof v === 'object' ? v : {}
  } catch {
    return {}
  }
}
function saveBest(id: string, pct: number) {
  try {
    const b = readBest()
    if ((b[id] ?? -1) < pct) localStorage.setItem(BEST_KEY, JSON.stringify({ ...b, [id]: pct }))
  } catch {
    /* storage blocked */
  }
}

const norm = (s: string) => s.toLowerCase().replace(/[〜～\s]/g, '')
const matches = (pt: GPoint, q: string) =>
  !q || [pt.p, pt.m, pt.f, pt.n ?? '', ...pt.ex.flat()].some((x) => norm(x).includes(q))

export default function Grammar({ level: raw }: { level?: string }) {
  const level: Level = LEVELS.includes(raw as Level) ? (raw as Level) : 'n5'
  const groups = GRAMMAR[level]
  const [query, setQuery] = useState('')
  const [best, setBest] = useState(readBest)
  const [timer, setTimer] = useState<TimerSettings>({ minutes: 0, autoSubmit: true })
  const [run, setRun] = useState<null | { qs: TQ[]; title: string; id?: string; style: 'test' | 'practice'; source: () => TQ[] }>(null)

  const q = norm(query)
  const shown = useMemo(() => groups.map((g) => ({ ...g, pts: g.pts.filter((p) => matches(p, q)) })).filter((g) => g.pts.length), [groups, q])
  const total = groups.reduce((n, g) => n + g.pts.length, 0)

  const start = (title: string, source: () => TQ[], style: 'test' | 'practice', id?: string) => setRun({ qs: source(), title, id, style, source })

  if (run)
    return (
      <div className="page narrow">
        <ExamRunner
          key={run.qs[0]?.id}
          questions={run.qs}
          title={run.title}
          minutes={run.style === 'test' ? timer.minutes : 0}
          autoSubmit={timer.autoSubmit}
          style={run.style}
          onExit={() => setRun(null)}
          onRetry={() => setRun({ ...run, qs: run.source() })}
          onFinish={(pct) => {
            if (run.id) {
              saveBest(run.id, pct)
              setBest(readBest())
            }
          }}
        />
      </div>
    )

  const mixed = () => {
    const pts = shuffle(groups.flatMap((g) => g.pts)).slice(0, 15)
    return shuffle(questionsFor(pts)).slice(0, 20)
  }

  return (
    <div className="page">
      <div className="page-head">
        <h1>Grammar</h1>
        <div className="seg" role="tablist" aria-label="JLPT level">
          {LEVELS.map((l) => (
            <a key={l} role="tab" aria-selected={level === l} className={level === l ? 'on' : ''} href={`#/grammar/${l}`}>{l.toUpperCase()}</a>
          ))}
        </div>
      </div>
      <p className="muted intro">
        {total} grammar points for JLPT {level.toUpperCase()}, grouped with the ones that are easy to mix up. Open a point to see
        how it connects, what it means, how it differs from its neighbours, and example sentences you can listen to. Then practise
        each group with test-style questions: 問題1 (choose the right form for the blank) and 問題2 (put the pieces in order, ★).
      </p>

      <div className="g-tools">
        <label className="search">
          <span className="sr-only">Search grammar</span>
          <input type="search" value={query} maxLength={40} placeholder="Search: ように, because, おかげ…" onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>

      <details className="panel form">
        <summary className="field-label">Mixed test: 20 questions from all {level.toUpperCase()} grammar</summary>
        <TimerFields value={timer} onChange={setTimer} />
        <div className="row gap-s">
          <button className="btn primary" onClick={() => start(`${level.toUpperCase()} grammar · mixed test`, mixed, 'test', `${level}:mixed`)}>
            Start test {best[`${level}:mixed`] !== undefined && <span className="tnum">· best {best[`${level}:mixed`]}%</span>}
          </button>
        </div>
      </details>

      {shown.length === 0 && <p className="center-text">Nothing matches “{query}”. Try a shorter search or another level.</p>}
      {shown.map((g) => (
        <Group
          key={g.t}
          g={g}
          best={best[`${level}:${g.t}`]}
          searching={!!q}
          onPractise={() => {
            const full = groups.find((x) => x.t === g.t)!
            start(g.t, () => shuffle(questionsFor(full.pts)), 'practice', `${level}:${g.t}`)
          }}
          onPoint={(pt) => start(pt.p, () => questionsFor([pt]), 'practice')}
        />
      ))}
    </div>
  )
}

function Group({ g, best, searching, onPractise, onPoint }: { g: GGroup; best?: number; searching: boolean; onPractise: () => void; onPoint: (p: GPoint) => void }) {
  const count = g.pts.reduce((n, p) => n + 1 + (p.o ? 1 : 0), 0)
  return (
    <section className="g-group">
      <h2>{g.t}</h2>
      {g.d && <p className="muted g-desc">{g.d}</p>}
      {g.pts.map((pt) => (
        <Point key={pt.p} pt={pt} open={searching} onPractise={() => onPoint(pt)} />
      ))}
      {!searching && (
        <div className="g-group-foot">
          <button className="btn" onClick={onPractise}>
            <Icon name="target" size={16} /> Practise this group ({count} questions)
          </button>
          {best !== undefined && <span className="muted small-text tnum">Best: {best}%</span>}
        </div>
      )}
    </section>
  )
}

function Point({ pt, open, onPractise }: { pt: GPoint; open: boolean; onPractise: () => void }) {
  return (
    <details className="g-point" open={open || undefined}>
      <summary>
        <span className="g-pat jp">{pt.p}</span>
        <span className="g-mean">{pt.m}</span>
      </summary>
      <div className="g-body">
        <p className="g-form jp"><b>Form</b>{pt.f}</p>
        {pt.n && <p className="g-note">{pt.n}</p>}
        <ul className="g-ex">
          {pt.ex.map(([jp, en]) => (
            <li key={jp}>
              <span className="jp">{jp}</span>
              <button className="icon-btn" aria-label="Listen" onClick={() => speak(jp.replace(/[ABＡＢ]「|」/g, ' '))}><Icon name="speaker" size={18} /></button>
              <span className="en">{en}</span>
            </li>
          ))}
        </ul>
        <button className="btn small quiet" onClick={onPractise}>Try {pt.o ? '2 questions' : '1 question'} on this</button>
      </div>
    </details>
  )
}
