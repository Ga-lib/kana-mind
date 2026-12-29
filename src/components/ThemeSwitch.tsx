import { useEffect, useRef, useState } from 'react'
import { setTheme, useTheme, type ThemeMode } from '../lib/theme'
import Icon, { type IconName } from './Icon'

const MODES: { id: ThemeMode; name: string; jp: string; hint: string; icon: IconName }[] = [
  { id: 'washi', name: 'Washi', jp: '和紙', hint: 'Light, like paper', icon: 'sun' },
  { id: 'sumi', name: 'Sumi', jp: '墨', hint: 'Night, like ink', icon: 'moon' },
  { id: 'omakase', name: 'Omakase', jp: 'お任せ', hint: 'Same as your device', icon: 'daynight' },
]

export default function ThemeSwitch() {
  const mode = useTheme()
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const current = MODES.find((m) => m.id === mode)!

  useEffect(() => {
    if (!open) return
    box.current?.querySelector<HTMLInputElement>('input:checked')?.focus()
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false)
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  return (
    <div className="theme" ref={box}>
      <button ref={button} className="theme-btn" aria-expanded={open} aria-label={`Colour mode: ${current.name}, ${current.hint}`} title="Colour mode" onClick={() => setOpen(!open)}>
        <Icon name={current.icon} size={19} />
      </button>
      {open && (
        <fieldset className="theme-menu">
          <legend className="sr-only">Colour mode</legend>
          {MODES.map((m) => (
            <label key={m.id} className={m.id === mode ? 'on' : ''}>
              <input type="radio" name="theme" className="sr-only" checked={m.id === mode} onChange={() => setTheme(m.id)} />
              <Icon name={m.icon} size={20} />
              <span>
                <b>{m.name}</b> <span className="jp">{m.jp}</span>
                <small>{m.hint}</small>
              </span>
            </label>
          ))}
        </fieldset>
      )}
    </div>
  )
}
