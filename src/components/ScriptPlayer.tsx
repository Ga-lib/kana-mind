import { useEffect, useRef, useState } from 'react'
import { lineShown, speakScript, type Line } from '../lib/speech'
import Icon from './Icon'

const WHO = { n: '', f: '女', m: '男' } as const

/** Plays a listening script; the text is only shown once the answer is revealed. */
export default function ScriptPlayer({ lines, reveal, exam, heard }: { lines: Line[]; reveal: boolean; exam: boolean; heard?: boolean }) {
  const [at, setAt] = useState(-1) // line being read, -1 when silent
  const [plays, setPlays] = useState(0)
  const [failed, setFailed] = useState(false)
  const stop = useRef<() => void>(() => {})
  useEffect(() => () => stop.current(), [])

  const play = (list: Line[], rate: number, from = 0) => {
    stop.current()
    setFailed(false)
    setAt(from)
    stop.current = speakScript(list, rate, (i) => setAt(from + i), (ok) => {
      setAt(-1)
      setFailed(!ok)
    })
  }
  const start = (rate: number) => {
    setPlays((n) => n + 1)
    play(lines, rate)
  }
  const halt = () => {
    stop.current()
    setAt(-1)
  }
  const on = at >= 0

  return (
    <div className="script">
      <div className="script-bar">
        {on ? (
          <button className="btn" onClick={halt}><Icon name="close" size={16} /> Stop</button>
        ) : (
          <>
            <button className="btn primary" onClick={() => start(0.95)}><Icon name="speaker" size={18} /> {plays ? 'Play again' : 'Play'}</button>
            {(!exam || reveal) && <button className="btn quiet" onClick={() => start(0.7)}><Icon name="slow" size={16} /> Slowly</button>}
          </>
        )}
        <span className="script-meter" aria-hidden><i style={{ width: `${on ? ((at + 1) / lines.length) * 100 : 0}%` }} /></span>
      </div>
      <p className="muted small-text" role="status">
        {failed ? 'No sound came out. Your device needs a Japanese voice; the notice on this page says how to add one.' : on ? 'Listen…' : plays > 1 && exam && !reveal ? `Played ${plays} times. The real exam plays it once.` : plays === 0 && !reveal ? (heard ? 'You will hear everything, including the choices.' : 'Read the question and the choices first, then press Play.') : ''}
      </p>
      {reveal && (
        <ol className="script-text jp" aria-label="Script">
          {lines.map(([who, text], i) => (
            <li key={i} className={i === at ? 'now' : ''}>
              <button onClick={() => play([lines[i]], 0.85, i)}>
                {WHO[who] && <b>{WHO[who]}</b>}<span>{lineShown(text)}</span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
