import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react'
import { LEVELS, type Level } from '../data'
import { buildKana, buildKanjiDrill, buildTest, kanjiExamCount, kanjiOfLevel, kanjiSets, listeningPool, listeningTimes, officialMinutes, poolSize, type KanjiDir, type KanjiPick, type TestKind, type TQ } from '../lib/jlptGen'
import { speak } from '../lib/speech'
import Icon from './Icon'
import ScriptPlayer from './ScriptPlayer'
import { fmtTime, TimerBadge, TimerFields, useCountdown, type TimerSettings } from './ExamTimer'

const KINDS: [TestKind, string, string][] = [
  ['full', 'Full mock test', '文字・語彙 + 文法 + 読解'],
  ['vocab', 'Vocabulary', '文字・語彙'],
  ['grammar', 'Grammar', '文法'],
  ['reading', 'Reading', '読解'],
  ['listening', 'Listening', '聴解'],
]
const SECTION_NAME: Record<string, string> = { vocab: '文字・語彙', grammar: '文法', reading: '読解', listening: '聴解', kana: 'かな', kanji: '漢字' }

// Best score per kanji set, kept in this browser only (a convenience, not part of synced progress).
const BEST_KEY = 'kanamind:kanji-best'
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
    /* storage blocked: nothing to remember */
  }
}

/** Underline __marked__ text, as on the test paper. */
function Marked({ text }: { text: string }) {
  return (
    <>
      {text.split(/(__[^_]+__)/).map((p, i) =>
        p.startsWith('__') ? <u key={i}>{p.slice(2, -2)}</u> : <Fragment key={i}>{p}</Fragment>,
      )}
    </>
  )
}

export default function JlptTests({ kind: mode }: { kind: 'jlpt' | 'kana' | 'kanji' }) {
  const [level, setLevel] = useState<Level>('n5')
  const [kind, setKind] = useState<TestKind>('full')
  const [style, setStyle] = useState<'test' | 'practice'>('test')
  const [timer, setTimer] = useState<TimerSettings>({ minutes: 0, autoSubmit: true })
  const [useOfficial, setUseOfficial] = useState(true)
  const [withListening, setWithListening] = useState(true)
  const [kanaLevels, setKanaLevels] = useState<Level[]>(['n5'])
  const [dir, setDir] = useState<'h2k' | 'k2h' | 'mix'>('mix')
  const [count, setCount] = useState(20)
  const [kDir, setKDir] = useState<KanjiDir>('mix')
  const [kPick, setKPick] = useState<string>('exam') // 'exam' | 'all' | set index
  const [best, setBest] = useState(readBest)
  const [running, setRunning] = useState<null | { qs: TQ[]; minutes: number; title: string; bestId?: string }>(null)
  const [loading, setLoading] = useState(false)

  const hasListening = kind === 'listening' || (kind === 'full' && withListening)
  const official = mode === 'jlpt' ? officialMinutes(level, kind, withListening) : 0
  const sets = kanjiSets(level)
  const kanjiPick = (): KanjiPick => (kPick === 'exam' ? { type: 'exam' } : kPick === 'all' ? { type: 'all' } : { type: 'set', index: +kPick })
  const pickName = kPick === 'exam' ? 'Exam-style sentences' : kPick === 'all' ? `All ${kanjiOfLevel(level).length} kanji` : `Set ${+kPick + 1}`
  const start = async () => {
    setLoading(true)
    if (mode === 'kanji') {
      setRunning({ qs: buildKanjiDrill(level, kDir, kanjiPick()), minutes: timer.minutes, title: `${level.toUpperCase()} kanji · ${pickName}`, bestId: `${level}:${kPick}:${kDir}` })
      setLoading(false)
      return
    }
    const qs = mode === 'jlpt' ? await buildTest(level, kind, withListening) : await buildKana(kanaLevels, dir, count)
    const minutes = mode === 'jlpt' && useOfficial ? official : timer.minutes
    const title = mode === 'jlpt' ? `JLPT ${level.toUpperCase()} · ${KINDS.find((k) => k[0] === kind)![1]}` : 'Kana conversion'
    setRunning({ qs, minutes, title })
    setLoading(false)
  }
  // Ask the missed ones again, with fresh words and options, until everything is right.
  const retryMissed = (keys: string[]) =>
    setRunning((r) => r && { ...r, qs: buildKanjiDrill(level, kDir, { type: 'keys', keys }), title: `${level.toUpperCase()} kanji · the ones you missed`, bestId: undefined })

  if (running)
    return (
      <ExamRunner
        key={running.qs[0]?.id + running.title}
        questions={running.qs}
        title={running.title}
        minutes={running.minutes}
        autoSubmit={timer.autoSubmit}
        style={style}
        onExit={() => setRunning(null)}
        onRetry={start}
        onRetryMissed={mode === 'kanji' ? retryMissed : undefined}
        onFinish={(pct) => {
          if (running.bestId) {
            saveBest(running.bestId, pct)
            setBest(readBest())
          }
        }}
      />
    )

  return (
    <div className="panel form">
      {mode === 'jlpt' ? (
        <>
          <p className="muted small-text">
            Original practice questions in the same formats as the real JLPT. The kanji reading and kanji writing parts are
            generated from the level’s word list, so every test is different.
          </p>
          <div className="field">
            <span className="field-label">Level</span>
            <div className="seg">
              {LEVELS.map((l) => (
                <button key={l} className={level === l ? 'on' : ''} onClick={() => setLevel(l)}>{l.toUpperCase()}</button>
              ))}
            </div>
            <span className="muted small-text">{poolSize(level)} written questions and {listeningPool(level)} listening questions in the {level.toUpperCase()} bank, plus kanji reading and writing questions generated from the word list. Each test draws a real-exam-sized mix.</span>
          </div>
          <div className="field">
            <span className="field-label">Section</span>
            <div className="chips">
              {KINDS.map(([k, label, jp]) => (
                <button key={k} className={`chip ${kind === k ? 'on' : ''}`} aria-pressed={kind === k} onClick={() => setKind(k)}>
                  {label} <span className="jp muted">{jp}</span>
                </button>
              ))}
            </div>
            {kind === 'full' && (
              <label className="check">
                <input type="checkbox" checked={withListening} onChange={(e) => setWithListening(e.target.checked)} />
                Include the listening part
              </label>
            )}
            {hasListening && (
              <span className="muted small-text">
                Turn your sound on. Your device reads the dialogues with its own Japanese voice, so they sound less natural than the exam
                recordings. The listening part is shorter than the real one: {listeningTimes(level).here} minutes here, {listeningTimes(level).real} in the exam.
              </span>
            )}
          </div>
        </>
      ) : mode === 'kanji' ? (
        <KanjiSetup
          level={level}
          setLevel={(l) => { setLevel(l); setKPick('exam') }}
          dir={kDir}
          setDir={setKDir}
          pick={kPick}
          setPick={setKPick}
          sets={sets}
          best={best}
        />
      ) : (
        <>
          <p className="muted small-text">Convert real JLPT words between hiragana and katakana. Wrong options use look-alike characters (シ/ツ, ソ/ン, ね/れ/わ), missing long-vowel marks and small っ.</p>
          <div className="field">
            <span className="field-label">Words from</span>
            <div className="chips">
              {LEVELS.map((l) => (
                <button key={l} className={`chip ${kanaLevels.includes(l) ? 'on' : ''}`} aria-pressed={kanaLevels.includes(l)} onClick={() => setKanaLevels(kanaLevels.includes(l) ? kanaLevels.filter((x) => x !== l) : [...kanaLevels, l])}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <span className="field-label">Direction</span>
            <div className="seg">
              <button className={dir === 'h2k' ? 'on' : ''} onClick={() => setDir('h2k')}>ひらがな → カタカナ</button>
              <button className={dir === 'k2h' ? 'on' : ''} onClick={() => setDir('k2h')}>カタカナ → ひらがな</button>
              <button className={dir === 'mix' ? 'on' : ''} onClick={() => setDir('mix')}>Both</button>
            </div>
          </div>
          <div className="field">
            <label className="field-label" htmlFor="kcount">Questions: <span className="tnum">{count}</span></label>
            <input id="kcount" type="range" min={10} max={60} step={5} value={count} onChange={(e) => setCount(+e.target.value)} />
          </div>
        </>
      )}

      <div className="field">
        <span className="field-label">How answers are checked</span>
        <div className="seg">
          <button className={style === 'test' ? 'on' : ''} onClick={() => setStyle('test')}>At the end (test)</button>
          <button className={style === 'practice' ? 'on' : ''} onClick={() => setStyle('practice')}>Right away</button>
        </div>
      </div>

      {mode === 'jlpt' && (
        <label className="check">
          <input type="checkbox" checked={useOfficial} onChange={(e) => setUseOfficial(e.target.checked)} />
          {hasListening ? 'Use an exam-paced time' : 'Use the official time'}: {official} min
        </label>
      )}
      {(mode !== 'jlpt' || !useOfficial) && <TimerFields value={timer} onChange={setTimer} />}
      {mode === 'jlpt' && useOfficial && (
        <label className="check">
          <input type="checkbox" checked={timer.autoSubmit} onChange={(e) => setTimer({ ...timer, autoSubmit: e.target.checked })} />
          Submit automatically when time is up
        </label>
      )}

      <button className="btn primary big" disabled={loading || (mode === 'kana' && !kanaLevels.length)} onClick={start}>
        {loading ? 'Preparing…' : style === 'test' ? 'Start test' : 'Start practice'}
      </button>
    </div>
  )
}

export function ExamRunner({
  questions,
  title,
  minutes,
  autoSubmit,
  style,
  onExit,
  onRetry,
  onRetryMissed,
  onFinish,
}: {
  questions: TQ[]
  title: string
  minutes: number
  autoSubmit: boolean
  style: 'test' | 'practice'
  onExit: () => void
  onRetry: () => void
  onRetryMissed?: (keys: string[]) => void
  onFinish?: (pct: number) => void
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null))
  const [flags, setFlags] = useState<boolean[]>(() => questions.map(() => false))
  const [idx, setIdx] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [reviewing, setReviewing] = useState(false)
  const [timeUp, setTimeUp] = useState(false)
  const [startedAt] = useState(Date.now())
  const [usedSec, setUsedSec] = useState(0)
  const test = style === 'test'

  const submit = () => {
    onFinish?.(Math.round((questions.filter((qq, i) => answers[i] === qq.answer).length / questions.length) * 100))
    setUsedSec(Math.round((Date.now() - startedAt) / 1000))
    setSubmitted(true)
    setReviewing(false)
  }
  const left = useCountdown(minutes * 60, !submitted, () => {
    setTimeUp(true)
    if (autoSubmit) submit()
  })

  const q = questions[idx]
  const a = answers[idx]
  const locked = submitted || (!test && a !== null)
  const reveal = submitted || (!test && a !== null)
  const go = (i: number) => setIdx(Math.max(0, Math.min(questions.length - 1, i)))
  const answered = answers.filter((x) => x !== null).length
  const askSubmit = () => {
    const missing = questions.length - answered
    if (missing === 0 || confirm(`${missing} ${missing === 1 ? 'question is' : 'questions are'} not answered. Submit anyway?`)) submit()
  }

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (submitted && !reviewing) return
      if (e.key === 'ArrowLeft') go(idx - 1)
      if (e.key === 'ArrowRight') go(idx + 1)
      const n = parseInt(e.key)
      if (!locked && n >= 1 && n <= q.options.length) setAnswers((l) => l.map((x, i) => (i === idx ? n - 1 : x)))
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })

  const bySection = useMemo(() => {
    const m = new Map<string, { right: number; total: number }>()
    questions.forEach((qq, i) => {
      const key = SECTION_NAME[qq.section]
      const s = m.get(key) ?? { right: 0, total: 0 }
      s.total++
      if (answers[i] === qq.answer) s.right++
      m.set(key, s)
    })
    return [...m]
  }, [questions, answers])

  if (submitted && !reviewing) {
    const right = questions.filter((qq, i) => answers[i] === qq.answer).length
    const pct = Math.round((right / questions.length) * 100)
    return (
      <div className="quiz card">
        <h2 className="result-title">{pct >= 80 ? 'Excellent' : pct >= 60 ? 'Passing level' : 'Keep practising'}</h2>
        <div className="score-ring" style={{ ['--p' as string]: pct }}><span>{pct}%</span></div>
        <p className="center-text">
          {right} of {questions.length} correct{minutes > 0 && <> · time used {fmtTime(usedSec)} of {minutes}:00</>}
          {timeUp && <> · time ran out</>}
        </p>
        <div className="section-scores">
          {bySection.map(([name, s]) => (
            <div key={name} className="panel stat"><b className="tnum jp">{s.right}/{s.total}</b><span className="muted small-text jp">{name}</span></div>
          ))}
        </div>
        <details className="review-list" open>
          <summary>Check every answer</summary>
          <ol>
            {questions.map((qq, i) => {
              const ok = answers[i] === qq.answer
              return (
                <li key={qq.id} className={ok ? 'ok' : 'no'}>
                  <button className="link jp" onClick={() => { setIdx(i); setReviewing(true) }}>
                    <span className="muted">{SECTION_NAME[qq.section]} {qq.part}</span> <Marked text={qq.prompt.length > 40 ? qq.prompt.slice(0, 40) + '…' : qq.prompt} />
                  </button>
                  <span className="review-ans jp">
                    {ok ? <Icon name="check" size={15} /> : <Icon name="cross" size={15} />}{' '}
                    {answers[i] === null ? <i className="muted">not answered</i> : <>{qq.options[answers[i]!]}</>}
                    {!ok && <> → <b>{qq.options[qq.answer]}</b></>}
                  </span>
                </li>
              )
            })}
          </ol>
        </details>
        {pct === 100 && onRetryMissed && <p className="center-text">Every answer right. Move on to the next set, or try “All” to check the whole level.</p>}
        <div className="row gap-s center">
          {onRetryMissed && pct < 100 && (
            <button className="btn primary" onClick={() => onRetryMissed(questions.filter((qq, i) => answers[i] !== qq.answer).map((qq) => qq.key!).filter(Boolean))}>
              Practise the {questions.length - right} I missed
            </button>
          )}
          <button className={`btn ${onRetryMissed && pct < 100 ? 'quiet' : 'primary'}`} onClick={onRetry}>{onRetryMissed ? 'Start again' : 'New test'}</button>
          <button className="btn quiet" onClick={onExit}>Done</button>
        </div>
      </div>
    )
  }

  const newPart = idx === 0 || questions[idx - 1].part !== q.part || questions[idx - 1].section !== q.section || questions[idx - 1].passage !== q.passage
  return (
    <div className="quiz card exam">
      <div className="quiz-top">
        <button className="btn small quiet" onClick={() => (submitted || answered === 0 || confirm('Leave this test? Your answers will be lost.')) && onExit()}>
          <Icon name="close" size={16} /> {submitted ? 'Close' : 'Quit'}
        </button>
        <span className="muted quiz-title">{title}</span>
        <TimerBadge left={left} total={minutes * 60} />
        <span className="muted tnum">{idx + 1} of {questions.length}</span>
      </div>
      <div className="progress"><div style={{ width: `${(answered / questions.length) * 100}%` }} /></div>
      {timeUp && !autoSubmit && !submitted && <p className="time-up" role="alert"><Icon name="cycle" size={16} /> Time is up. Finish and submit when you’re ready.</p>}

      <div className={`exam-part ${newPart ? 'fresh' : ''}`}>
        <p className="exam-instr jp"><b>{SECTION_NAME[q.section]} {q.part}</b> {q.instruction}</p>
        <p className="muted small-text">{q.instructionEn}</p>
      </div>
      {q.passage && <div className="exam-passage jp">{q.passage.split('\n').map((l, i) => <p key={i}>{l}</p>)}</div>}

      {q.audio && <ScriptPlayer key={`${q.id}-audio`} lines={q.audio} reveal={reveal} exam={test} heard={q.heard} />}

      <div key={q.id} className={`exam-prompt jp ${q.big ? 'big' : ''}`}>
        <span className="exam-num tnum">{idx + 1}</span>
        <span>{q.heard && !reveal ? <span className="muted small-text">Listen, then choose a number.</span> : <Marked text={q.prompt} />}</span>
        {q.section === 'kana' && (
          <button className="icon-btn" aria-label="Play the word" onClick={() => speak(q.prompt)}><Icon name="speaker" size={20} /></button>
        )}
        {q.say && reveal && (
          <button className="icon-btn" aria-label="Hear the reading" onClick={() => speak(q.say!)}><Icon name="speaker" size={20} /></button>
        )}
      </div>

      <div className={`options exam-opts ${q.heard && !reveal ? 'numbers' : q.options.some((o) => o.length > 14) ? 'long' : ''}`}>
        {q.options.map((o, i) => {
          const state = reveal ? (i === q.answer ? 'right' : i === a ? 'wrong' : 'dim') : a === i ? 'picked' : ''
          return (
            <button
              key={i}
              className={`opt jp ${state}`}
              aria-pressed={a === i}
              onClick={() => !locked && setAnswers((l) => l.map((x, j) => (j === idx ? i : x)))}
            >
              <span className="key">{i + 1}</span>
              {q.heard && !reveal ? <span className="sr-only">Option {i + 1}</span> : o}
            </button>
          )
        })}
      </div>
      {reveal && (
        <p className={`exam-explain ${a === q.answer ? 'good' : 'bad'}`}>
          <Icon name={a === q.answer ? 'check' : 'cross'} size={16} /> <span>{q.explain}</span>
        </p>
      )}

      <div className="quiz-nav">
        <button className="btn quiet" disabled={idx === 0} onClick={() => go(idx - 1)}><Icon name="left" size={16} /> Back</button>
        {!submitted && test && (
          <button className={`btn small quiet ${flags[idx] ? 'flagged' : ''}`} aria-pressed={flags[idx]} onClick={() => setFlags((f) => f.map((x, i) => (i === idx ? !x : x)))}>
            {flags[idx] ? 'Marked for review' : 'Mark for review'}
          </button>
        )}
        {idx < questions.length - 1 ? (
          <button className="btn primary" onClick={() => go(idx + 1)}>Next <Icon name="right" size={16} /></button>
        ) : submitted ? (
          <button className="btn primary" onClick={() => setReviewing(false)}>Back to results</button>
        ) : test ? (
          <button className="btn primary" onClick={askSubmit}>Submit test</button>
        ) : (
          <button className="btn primary" disabled={answered < questions.length} onClick={submit}>See results</button>
        )}
      </div>

      <nav className="q-palette" aria-label="Questions">
        {questions.map((qq, i) => {
          const ans = answers[i]
          const st = ans === null ? (submitted ? 'wrong' : '') : test && !submitted ? 'answered' : ans === qq.answer ? 'right' : 'wrong'
          return (
            <button key={qq.id} className={`${st} ${i === idx ? 'now' : ''} ${flags[i] && !submitted ? 'flag' : ''}`} aria-current={i === idx} aria-label={`Question ${i + 1}${ans === null ? ', not answered' : ''}${flags[i] ? ', marked' : ''}`} onClick={() => go(i)}>
              {i + 1}
            </button>
          )
        })}
        {test && !submitted && <button className="btn small primary palette-submit" onClick={askSubmit}>Submit</button>}
      </nav>
    </div>
  )
}

function KanjiSetup({
  level, setLevel, dir, setDir, pick, setPick, sets, best,
}: {
  level: Level
  setLevel: (l: Level) => void
  dir: KanjiDir
  setDir: (d: KanjiDir) => void
  pick: string
  setPick: (p: string) => void
  sets: string[][]
  best: Record<string, number>
}) {
  const total = kanjiOfLevel(level).length
  const done = sets.filter((_, i) => (best[`${level}:${i}:${dir}`] ?? 0) === 100).length
  const chip = (id: string, label: ReactNode, title?: string) => {
    const b = best[`${level}:${id}:${dir}`]
    return (
      <button key={id} className={`chip ${pick === id ? 'on' : ''} ${b === 100 ? 'mastered' : ''}`} aria-pressed={pick === id} title={title} onClick={() => setPick(id)}>
        {label}
        {b !== undefined && <span className="muted tnum"> {b}%</span>}
      </button>
    )
  }
  return (
    <>
      <p className="muted small-text">
        Every JLPT kanji of the level, one question each, in the real test’s two formats: 問題1 漢字読み (choose the hiragana
        reading) and 問題2 表記 (choose the right kanji). Wrong options are the exam’s usual traps: long and short vowels,
        voicing, small っ, look-alike kanji, same-sound kanji and wrong okurigana.
      </p>
      <div className="field">
        <span className="field-label">Level</span>
        <div className="seg">
          {LEVELS.map((l) => (
            <button key={l} className={level === l ? 'on' : ''} onClick={() => setLevel(l)}>{l.toUpperCase()}</button>
          ))}
        </div>
      </div>
      <div className="field">
        <span className="field-label">Direction</span>
        <div className="seg">
          <button className={dir === 'read' ? 'on' : ''} onClick={() => setDir('read')}>漢字 → ひらがな</button>
          <button className={dir === 'write' ? 'on' : ''} onClick={() => setDir('write')}>ひらがな → 漢字</button>
          <button className={dir === 'mix' ? 'on' : ''} onClick={() => setDir('mix')}>Both</button>
        </div>
      </div>
      <div className="field">
        <span className="field-label">Questions</span>
        <div className="chips">
          {chip('exam', <>Exam-style sentences <span className="muted">({kanjiExamCount(level)})</span></>)}
          {chip('all', <>All {total} kanji</>)}
        </div>
        <span className="field-label small-text">Sets of 20 kanji · {done} of {sets.length} at 100%</span>
        <div className="chips">
          {sets.map((s, i) => chip(String(i), <>Set {i + 1} <span className="jp muted">{s.slice(0, 3).join('')}…</span></>, s.join(' ')))}
        </div>
        <span className="muted small-text">
          To be ready for the test: get every set to 100% (after each round, practise the ones you missed until none are left),
          then do “All {total} kanji” and the exam-style sentences. Each round picks different words, so you learn the kanji, not
          the answers.
        </span>
      </div>
    </>
  )
}
