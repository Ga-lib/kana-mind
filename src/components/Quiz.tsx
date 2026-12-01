import { useEffect, useMemo, useRef, useState } from 'react'
import { itemsOf, LOOKALIKES, type Item } from '../data'
import { speak } from '../lib/speech'
import { record } from '../lib/store'
import { sample, shuffle } from '../lib/util'
import { MnemonicCard } from './CharDetail'
import Icon from './Icon'
import WriteCheck from './WriteCheck'
import { fmtTime, TimerBadge, useCountdown } from './ExamTimer'

export type Mode = 'pick-romaji' | 'type-romaji' | 'pick-char' | 'listen' | 'reading' | 'write'

export const MODE_LABEL: Record<Mode, string> = {
  'pick-romaji': 'See it, choose the sound',
  'type-romaji': 'See it, type the sound',
  'pick-char': 'Read the sound, choose the character',
  listen: 'Hear it, choose the character',
  reading: 'Read the word, choose its reading',
  write: 'Hear it, write it from memory',
}

interface Q {
  item: Item
  mode: Mode
  prompt: string
  options: string[]
  answer: string
  exampleIdx?: number
}

const lookalikeOf = new Map<string, string[]>()
LOOKALIKES.forEach((g) => g.chars.forEach((c) => lookalikeOf.set(c, g.chars.filter((x) => x !== c))))

// Accept common alternative romanisations (Kunrei/Nihon-shiki) when typing.
const ALT: [RegExp, string][] = [
  [/^si/, 'shi'], [/^ti/, 'chi'], [/^tu$/, 'tsu'], [/^hu$/, 'fu'], [/^(zi|di)$/, 'ji'], [/^du$/, 'zu'],
  [/^sy/, 'sh'], [/^ty/, 'ch'], [/^cy/, 'ch'], [/^(zy|jy)/, 'j'], [/^wo$/, 'o'], [/^nn$/, 'n'],
]
function norm(s: string) {
  let x = s.trim().toLowerCase()
  for (const [re, to] of ALT) x = x.replace(re, to)
  return x.replace(/^shii/, 'shi').replace(/^chii/, 'chi')
}

function label(it: Item) {
  return it.script === 'kanji' ? it.meaning! : it.romaji
}

function makeQ(item: Item, modes: Mode[]): Q {
  let usable = modes.filter((m) => !(m === 'type-romaji' && item.script === 'kanji') && !(m === 'reading' && !item.examples))
  if (!usable.length) usable = ['pick-romaji']
  const mode = usable[Math.floor(Math.random() * usable.length)]
  const pool = itemsOf(item.script).filter((i) => i.id !== item.id && label(i) !== label(item))
  const near = pool.filter((i) => lookalikeOf.get(item.char)?.includes(i.char) || i.group === item.group)
  const distract = shuffle([...sample(near, 2), ...sample(pool, 6)]).filter(
    (v, i, a) => a.findIndex((x) => label(x) === label(v)) === i,
  )

  if (mode === 'write') return { item, mode, prompt: label(item), options: [], answer: item.char }
  if (mode === 'reading' && item.examples) {
    const exampleIdx = Math.floor(Math.random() * item.examples.length)
    const ex = item.examples[exampleIdx]
    const others = shuffle(itemsOf('kanji').flatMap((k) => k.examples ?? []).filter((e) => e.r !== ex.r))
      .slice(0, 3)
      .map((e) => e.r)
    return { item, mode, prompt: ex.w, options: shuffle([ex.r, ...others]), answer: ex.r, exampleIdx }
  }
  if (mode === 'pick-romaji' || mode === 'type-romaji') {
    return { item, mode, prompt: item.char, options: shuffle([label(item), ...distract.slice(0, 3).map(label)]), answer: label(item) }
  }
  // pick-char & listen
  return {
    item,
    mode,
    prompt: mode === 'listen' ? '' : label(item),
    options: shuffle([item.char, ...distract.slice(0, 3).map((d) => d.char)]),
    answer: item.char,
  }
}


/** How a quiz runs: instant feedback (practice) or an exam you submit at the end (test), optionally timed. */
export interface QuizSettings {
  style: 'practice' | 'test'
  minutes: number
  autoSubmit: boolean
}
export const DEFAULT_SETTINGS: QuizSettings = { style: 'practice', minutes: 0, autoSubmit: true }

const modeLabel = (q: Q) =>
  q.item.script === 'kanji' && q.mode === 'pick-char'
    ? 'Read the meaning, choose the kanji'
    : q.item.script === 'kanji' && q.mode === 'pick-romaji'
      ? 'See the kanji, choose its meaning'
      : MODE_LABEL[q.mode]

// Each question's saved answer: the option/text chosen, or 'pass' / 'fail' for writing.
type Answer = string | null
const isRight = (q: Q, a: Answer) => (q.mode === 'write' ? a === 'pass' : a !== null && norm(a) === norm(q.answer))
const shown = (q: Q) => (q.mode === 'reading' ? q.answer : label(q.item))

export default function Quiz({
  items,
  modes,
  title,
  onExit,
  settings = DEFAULT_SETTINGS,
}: {
  items: Item[]
  modes: Mode[]
  title: string
  onExit: () => void
  settings?: QuizSettings
}) {
  const [seed, setSeed] = useState(0)
  const [queue, setQueue] = useState<Item[]>(() => shuffle(items))
  // Keyed on the mode list's contents, not its identity: parents pass a fresh array each render.
  const modeKey = modes.join(',')
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const questions = useMemo(() => queue.map((it) => makeQ(it, modes)), [queue, modeKey, seed])
  const [answers, setAnswers] = useState<Answer[]>(() => questions.map(() => null))
  const [drafts, setDrafts] = useState<string[]>(() => questions.map(() => '')) // typed text before checking
  const [idx, setIdx] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [reviewing, setReviewing] = useState(false)
  const [timeUp, setTimeUp] = useState(false)
  const [startedAt, setStartedAt] = useState(Date.now())
  const [usedSec, setUsedSec] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const test = settings.style === 'test'
  const q = questions[idx]
  const a = answers[idx] ?? null
  // In practice style an answer is final as soon as it's given; in test style only after submitting.
  const locked = submitted || (!test && a !== null)

  const submit = () => {
    if (submitted) return
    // Practice answers were already recorded one by one; tests are recorded on submit.
    if (test) questions.forEach((qq, i) => record(qq.item.id, isRight(qq, answers[i] ?? null)))
    setUsedSec(Math.round((Date.now() - startedAt) / 1000))
    setSubmitted(true)
  }
  const left = useCountdown(settings.minutes * 60, !submitted, () => {
    setTimeUp(true)
    if (settings.autoSubmit) submit()
  })

  useEffect(() => {
    if (!q || submitted) return
    if ((q.mode === 'listen' || q.mode === 'write') && answers[idx] === null) setTimeout(() => speak(q.item.speak), 150)
    if (q.mode === 'type-romaji' && !locked) setTimeout(() => inputRef.current?.focus(), 50)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, q])

  const go = (i: number) => setIdx(Math.max(0, Math.min(questions.length - 1, i)))
  const setAnswer = (v: Answer) => setAnswers((list) => list.map((x, i) => (i === idx ? v : x)))

  const choose = (opt: string) => {
    if (locked || !q) return
    setAnswer(opt)
    if (test) return
    const ok = isRight(q, opt)
    record(q.item.id, ok)
    speak(q.mode === 'reading' ? q.answer : q.item.speak)
    if (ok && idx < questions.length - 1) setTimeout(() => setIdx((i) => (i === idx ? i + 1 : i)), 750)
  }

  // Writing: passing needs every stroke right, in order, first time.
  const written = (passed: boolean) => {
    if (submitted || !q) return
    if (!test && answers[idx] !== null) return
    setAnswer(passed ? 'pass' : 'fail')
    if (!test) {
      record(q.item.id, passed)
      if (passed && idx < questions.length - 1) setTimeout(() => setIdx((i) => (i === idx ? i + 1 : i)), 1400)
    }
  }

  const restart = (list: Item[]) => {
    const fresh = shuffle(list)
    setQueue(fresh)
    setSeed((s) => s + 1)
    setAnswers(fresh.map(() => null))
    setDrafts(fresh.map(() => ''))
    setIdx(0)
    setSubmitted(false)
    setReviewing(false)
    setTimeUp(false)
    setStartedAt(Date.now())
  }
  // Keep answer arrays in step when the question list is rebuilt.
  useEffect(() => {
    setAnswers((prev) => (prev.length === questions.length ? prev : questions.map(() => null)))
    setDrafts((prev) => (prev.length === questions.length ? prev : questions.map(() => '')))
  }, [questions])

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((submitted && !reviewing) || !q) return
      const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement
      if (!typing && e.key === 'ArrowLeft') go(idx - 1)
      if (!typing && e.key === 'ArrowRight') go(idx + 1)
      if (typing || q.mode === 'write' || q.mode === 'type-romaji') return
      const n = parseInt(e.key)
      if (n >= 1 && n <= q.options.length) choose(q.options[n - 1])
      if (e.key === 'Enter' && a !== null) go(idx + 1)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })

  const answeredCount = answers.filter((x) => x !== null).length
  const score = questions.reduce((n, qq, i) => n + (isRight(qq, answers[i] ?? null) ? 1 : 0), 0)
  const practiceDone = !test && answeredCount === questions.length

  if (submitted && !reviewing) {
    const pct = Math.round((score / questions.length) * 100)
    const missed = questions.filter((qq, i) => !isRight(qq, answers[i] ?? null))
    return (
      <div className="quiz card">
        <h2 className="result-title">{pct >= 90 ? 'Excellent' : pct >= 60 ? 'Good work' : 'Keep going'}</h2>
        <div className="score-ring" style={{ ['--p' as string]: pct }}>
          <span>{pct}%</span>
        </div>
        <p className="center-text">
          {score} of {questions.length} correct
          {settings.minutes > 0 && <> · time used {fmtTime(Math.min(usedSec, settings.minutes * 60 + 3600))}</>}
          {timeUp && <> · time ran out</>}. Misses come back sooner in Review.
        </p>
        <details className="review-list" open={questions.length <= 30}>
          <summary>Check every answer</summary>
          <ol>
            {questions.map((qq, i) => {
              const ans = answers[i] ?? null
              const ok = isRight(qq, ans)
              return (
                <li key={i} className={ok ? 'ok' : 'no'}>
                  <button className="link" onClick={() => { setIdx(i); setReviewing(true) }}>
                    <span className={`jp ${qq.item.script}`}>{qq.mode === 'reading' ? qq.prompt : qq.item.char}</span>
                  </button>{' '}
                  <span className="muted small-text">{modeLabel(qq)}</span>
                  <span className="review-ans">
                    {ok ? <Icon name="check" size={15} /> : <Icon name="cross" size={15} />}{' '}
                    {ans === null ? <i className="muted">not answered</i> : qq.mode === 'write' ? (ans === 'pass' ? 'written correctly' : 'writing had mistakes') : <>your answer: <b>{ans}</b></>}
                    {!ok && <> · correct: <b>{qq.mode === 'write' ? qq.item.char : qq.answer}</b></>}
                  </span>
                </li>
              )
            })}
          </ol>
        </details>
        {missed.length > 0 && (
          <>
            <h3>Re-read these stories</h3>
            <div className="missed">
              {[...new Map(missed.map((m) => [m.item.id, m.item])).values()].slice(0, 12).map((m) => (
                <MnemonicCard key={m.id} item={m} compact />
              ))}
            </div>
          </>
        )}
        <div className="row gap-s center">
          {missed.length > 0 && (
            <button className="btn primary" onClick={() => restart([...new Map(missed.map((m) => [m.item.id, m.item])).values()])}>
              Retry the {new Set(missed.map((m) => m.item.id)).size} I missed
            </button>
          )}
          <button className="btn" onClick={() => restart(items)}>Again</button>
          <button className="btn quiet" onClick={onExit}>Done</button>
        </div>
      </div>
    )
  }

  if (!q) return null
  const isCharOpt = q.mode === 'pick-char' || q.mode === 'listen'
  const correct = a !== null && isRight(q, a)
  const showFeedback = locked && (!test || submitted)
  const last = idx === questions.length - 1

  return (
    <div className="quiz card">
      <div className="quiz-top">
        <button className="btn small quiet" onClick={() => (answeredCount === 0 || confirm('Quit this quiz? Your answers so far will be lost.')) && onExit()}>
          <Icon name="close" size={16} /> Quit
        </button>
        <span className="muted quiz-title">{title}{test && ' · test'}</span>
        <TimerBadge left={left} total={settings.minutes * 60} />
        <span className="muted tnum">{idx + 1} of {questions.length}</span>
      </div>
      <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={answeredCount}>
        <div style={{ width: `${(answeredCount / questions.length) * 100}%` }} />
      </div>
      {timeUp && !settings.autoSubmit && (
        <p className="time-up" role="alert"><Icon name="cycle" size={16} /> Time is up. You can finish, then submit to see how you did.</p>
      )}

      <div className="q-label">{modeLabel(q)}</div>
      <div key={idx} className={`q-prompt ${q.mode === 'pick-char' || q.mode === 'write' ? 'romaji-prompt' : ''} ${q.item.script}`}>
        {q.mode === 'listen' ? (
          <button className="listen-btn" aria-label="Play the sound again" onClick={() => speak(q.item.speak)}><Icon name="speaker" size={44} /></button>
        ) : (
          q.prompt
        )}
      </div>
      {(q.mode === 'listen' || q.mode === 'write') && (
        <button className="btn small quiet center-block" onClick={() => speak(q.item.speak, 0.5)}><Icon name="slow" size={16} /> Slowly</button>
      )}

      {q.mode === 'write' ? (
        <div className="quiz-write">
          <WriteCheck key={idx + ':' + seed} text={q.item.char} speakText={q.item.speak} mode="memory" allowModeSwitch={false} size={250} onResult={written} />
          {test && a !== null && <p className="muted small-text center-text">Saved. You can write it again to change your answer.</p>}
        </div>
      ) : q.mode === 'type-romaji' ? (
        <form
          className="type-form"
          onSubmit={(e) => {
            e.preventDefault()
            if (!locked && drafts[idx].trim()) {
              if (test) {
                setAnswer(drafts[idx])
                go(idx + 1)
              } else choose(drafts[idx])
            } else if (locked) go(idx + 1)
          }}
        >
          <input
            ref={inputRef}
            value={locked ? (a ?? '') : drafts[idx]}
            onChange={(e) => {
              const v = e.target.value
              setDrafts((list) => list.map((x, i) => (i === idx ? v : x)))
              if (test) setAnswer(v.trim() ? v : null)
            }}
            placeholder="Type the sound, e.g. ka"
            aria-label="Your answer in romaji"
            autoCapitalize="off"
            autoComplete="off"
            spellCheck={false}
            readOnly={locked}
            className={showFeedback ? (correct ? 'right' : 'wrong') : ''}
          />
          <button className="btn primary">{test ? 'Save' : locked ? 'Next' : 'Check'}</button>
        </form>
      ) : (
        <div className={`options ${isCharOpt ? 'char-opts' : ''}`}>
          {q.options.map((o, i) => {
            const state = showFeedback ? (o === q.answer ? 'right' : o === a ? 'wrong' : 'dim') : a === o ? 'picked' : ''
            return (
              <button key={o + i} className={`opt ${state} ${isCharOpt ? q.item.script : ''}`} aria-pressed={a === o} onClick={() => choose(o)}>
                <span className="key">{i + 1}</span>
                {o}
              </button>
            )
          })}
        </div>
      )}

      {showFeedback && !correct && (
        <div className="feedback">
          <div className="bad feedback-line">
            <Icon name="cross" size={18} /> Not quite: <b className={q.item.script}>{q.item.char}</b> = <b>{shown(q)}</b>
            {q.mode === 'reading' && q.exampleIdx !== undefined && <> ({q.item.examples![q.exampleIdx].m})</>}
          </div>
          <MnemonicCard item={q.item} compact />
        </div>
      )}
      {showFeedback && correct && <div className="good center-text pop" role="status"><Icon name="check" size={20} /> {q.item.char} = {shown(q)}</div>}

      {submitted && (
        <div className="row center"><button className="btn small" onClick={() => setReviewing(false)}>Back to results</button></div>
      )}
      <div className="quiz-nav">
        <button className="btn quiet" disabled={idx === 0} onClick={() => go(idx - 1)}>
          <Icon name="left" size={16} /> Back
        </button>
        {!last ? (
          <button className="btn primary" onClick={() => go(idx + 1)}>
            Next <Icon name="right" size={16} />
          </button>
        ) : submitted ? (
          <button className="btn primary" onClick={() => setReviewing(false)}>Back to results</button>
        ) : test ? (
          <button
            className="btn primary"
            onClick={() => {
              const missing = questions.length - answeredCount
              if (missing === 0 || confirm(`${missing} ${missing === 1 ? 'question is' : 'questions are'} not answered. Submit anyway?`)) submit()
            }}
          >
            Submit test
          </button>
        ) : (
          <button className="btn primary" disabled={!practiceDone && a === null} onClick={() => (practiceDone ? submit() : go(questions.findIndex((_, i) => answers[i] === null)))}>
            {practiceDone ? 'See results' : 'Next unanswered'}
          </button>
        )}
      </div>

      <nav className="q-palette" aria-label="Questions">
        {questions.map((qq, i) => {
          const ans = answers[i] ?? null
          const st = ans === null ? (submitted ? 'wrong' : '') : test && !submitted ? 'answered' : isRight(qq, ans) ? 'right' : 'wrong'
          return (
            <button key={i} className={`${st} ${i === idx ? 'now' : ''}`} aria-current={i === idx} aria-label={`Question ${i + 1}${ans === null ? ', not answered' : ''}`} onClick={() => go(i)}>
              {i + 1}
            </button>
          )
        })}
        {test && !submitted && (
          <button className="btn small primary palette-submit" onClick={() => {
            const missing = questions.length - answeredCount
            if (missing === 0 || confirm(`${missing} ${missing === 1 ? 'question is' : 'questions are'} not answered. Submit anyway?`)) submit()
          }}>Submit</button>
        )}
      </nav>
    </div>
  )
}
