import { Fragment, useEffect, useMemo, useState } from 'react'
import type { Level } from '../data'
import { buildKana, buildTest, officialMinutes, poolSize, type TestKind, type TQ } from '../lib/jlptGen'
import { speak } from '../lib/speech'
import Icon from './Icon'
import { fmtTime, TimerBadge, TimerFields, useCountdown, type TimerSettings } from './ExamTimer'

const LEVELS: Level[] = ['n5', 'n4', 'n3']
const KINDS: [TestKind, string, string][] = [
  ['full', 'Full mock test', '文字・語彙 + 文法 + 読解'],
  ['vocab', 'Vocabulary', '文字・語彙'],
  ['grammar', 'Grammar', '文法'],
  ['reading', 'Reading', '読解'],
]
const SECTION_NAME: Record<string, string> = { vocab: '文字・語彙', grammar: '文法', reading: '読解', kana: 'かな' }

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

export default function JlptTests({ kind: mode }: { kind: 'jlpt' | 'kana' }) {
  const [level, setLevel] = useState<Level>('n5')
  const [kind, setKind] = useState<TestKind>('full')
  const [style, setStyle] = useState<'test' | 'practice'>('test')
  const [timer, setTimer] = useState<TimerSettings>({ minutes: 0, autoSubmit: true })
  const [useOfficial, setUseOfficial] = useState(true)
  const [kanaLevels, setKanaLevels] = useState<Level[]>(['n5'])
  const [dir, setDir] = useState<'h2k' | 'k2h' | 'mix'>('mix')
  const [count, setCount] = useState(20)
  const [running, setRunning] = useState<null | { qs: TQ[]; minutes: number; title: string }>(null)
  const [loading, setLoading] = useState(false)

  const official = mode === 'jlpt' ? officialMinutes(level, kind) : 0
  const start = async () => {
    setLoading(true)
    const qs = mode === 'jlpt' ? await buildTest(level, kind) : await buildKana(kanaLevels, dir, count)
    const minutes = mode === 'jlpt' && useOfficial ? official : timer.minutes
    const title = mode === 'jlpt' ? `JLPT ${level.toUpperCase()} · ${KINDS.find((k) => k[0] === kind)![1]}` : 'Kana conversion'
    setRunning({ qs, minutes, title })
    setLoading(false)
  }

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
            <span className="muted small-text">{poolSize(level)} hand-written questions in the {level.toUpperCase()} bank, plus kanji reading and writing questions generated from the word list. Each test draws a real-exam-sized mix.</span>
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
          </div>
        </>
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
          Use the official time: {official} min
        </label>
      )}
      {(mode === 'kana' || !useOfficial) && <TimerFields value={timer} onChange={setTimer} />}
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

function ExamRunner({
  questions,
  title,
  minutes,
  autoSubmit,
  style,
  onExit,
  onRetry,
}: {
  questions: TQ[]
  title: string
  minutes: number
  autoSubmit: boolean
  style: 'test' | 'practice'
  onExit: () => void
  onRetry: () => void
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
        <div className="row gap-s center">
          <button className="btn primary" onClick={onRetry}>New test</button>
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

      <div key={q.id} className={`exam-prompt jp ${q.big ? 'big' : ''}`}>
        <span className="exam-num tnum">{idx + 1}</span>
        <span><Marked text={q.prompt} /></span>
        {q.section === 'kana' && (
          <button className="icon-btn" aria-label="Play the word" onClick={() => speak(q.prompt)}><Icon name="speaker" size={20} /></button>
        )}
      </div>

      <div className={`options exam-opts ${q.options.some((o) => o.length > 14) ? 'long' : ''}`}>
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
              {o}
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
