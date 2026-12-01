import { useEffect, useRef, useState } from 'react'
import { sfx } from '../lib/sound'
import Icon from './Icon'

export interface TimerSettings {
  minutes: number // 0 = no timer
  autoSubmit: boolean
}

/**
 * Countdown for timed quizzes and tests. Warns (sound + colour) with one minute left, plays an alarm
 * at zero and calls onExpire. If the test keeps going (auto-submit off) it counts the overtime.
 * Based on wall-clock time, so it stays correct if the tab is in the background.
 */
export function useCountdown(seconds: number, running: boolean, onExpire: () => void) {
  const [left, setLeft] = useState(seconds)
  const end = useRef(Date.now() + seconds * 1000)
  const warned = useRef(false)
  const expired = useRef(false)
  const expireRef = useRef(onExpire)
  expireRef.current = onExpire

  useEffect(() => {
    end.current = Date.now() + seconds * 1000
    warned.current = seconds <= 60
    expired.current = false
    setLeft(seconds)
  }, [seconds])

  useEffect(() => {
    if (!seconds || !running) return
    const tick = () => {
      const l = Math.round((end.current - Date.now()) / 1000)
      setLeft(l)
      if (!warned.current && l <= 60 && l > 0) {
        warned.current = true
        sfx.warn()
      }
      if (!expired.current && l <= 0) {
        expired.current = true
        sfx.alarm()
        expireRef.current()
      }
    }
    tick()
    const t = setInterval(tick, 250)
    return () => clearInterval(t)
  }, [seconds, running])

  return left
}

export const fmtTime = (s: number) => {
  const a = Math.abs(s)
  const m = Math.floor(a / 60)
  return `${s < 0 ? '+' : ''}${m}:${String(a % 60).padStart(2, '0')}`
}

export function TimerBadge({ left, total }: { left: number; total: number }) {
  if (!total) return null
  const state = left <= 0 ? 'over' : left <= 60 ? 'low' : ''
  return (
    <span className={`timer-badge ${state}`} role="timer" aria-live={state ? 'assertive' : 'off'} aria-label={left <= 0 ? `Time is up, ${fmtTime(left)} over` : `${fmtTime(left)} left`}>
      <Icon name="cycle" size={15} /> <b className="tnum">{left <= 0 ? `Time up ${fmtTime(left)}` : fmtTime(left)}</b>
    </span>
  )
}

/** Settings controls shared by Practice and Tests. */
export function TimerFields({ value, onChange, presets = [0, 1, 3, 5, 10, 15, 20, 30, 45, 60] }: { value: TimerSettings; onChange: (v: TimerSettings) => void; presets?: number[] }) {
  return (
    <div className="field">
      <span className="field-label">Timer</span>
      <div className="chips">
        {presets.map((m) => (
          <button key={m} type="button" className={`chip ${value.minutes === m ? 'on' : ''}`} aria-pressed={value.minutes === m} onClick={() => onChange({ ...value, minutes: m })}>
            {m === 0 ? 'Off' : `${m} min`}
          </button>
        ))}
      </div>
      {value.minutes > 0 && (
        <label className="check">
          <input type="checkbox" checked={value.autoSubmit} onChange={(e) => onChange({ ...value, autoSubmit: e.target.checked })} />
          Submit automatically when time is up
        </label>
      )}
    </div>
  )
}
