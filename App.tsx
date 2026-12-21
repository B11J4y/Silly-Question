import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { config, fill } from './config'
import Celebration, { Photo } from './Celebration'

// "No" starts dodging the mouse or finger after this many presses
const DODGE_AFTER = 5

export default function App() {
  const [screen, setScreen] = useState<'intro' | 'ask' | 'popup' | 'done'>(config.showIntro ? 'intro' : 'ask')
  const [tries, setTries] = useState(0)
  const [scale, setScale] = useState(1)
  const [noStyle, setNoStyle] = useState<CSSProperties>({})
  const yes = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    document.title = fill(config.pageTitle)
    config.cats.forEach(c => { if (c.photo) new Image().src = c.photo })
  }, [])

  function place() {
    const el = yes.current
    if (!el || !tries) return
    const vw = document.documentElement.clientWidth, vh = innerHeight
    const s = Math.min(1 + tries * 0.19, (Math.min(vw, 390) * 0.86) / el.offsetWidth)
    setScale(s)
    const r = el.getBoundingClientRect()
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2
    const hw = (el.offsetWidth * s) / 2, hh = (el.offsetHeight * s) / 2
    // 56px keeps the rotated button clear of edges and of Yes
    const pad = 56, left = Math.max(0, (vw - 420) / 2)
    const width = Math.min(vw, 420)
    let x = left + pad, y = pad
    for (let i = 0; i < 80; i++) {
      const px = left + pad + Math.random() * (width - pad * 2)
      const py = pad + Math.random() * (vh - pad * 2)
      if (Math.abs(px - cx) > hw + pad || Math.abs(py - cy) > hh + pad) { x = px; y = py; break }
    }
    setNoStyle({ position: 'fixed', zIndex: 20, left: x - 38, top: y - 20, minWidth: 76, height: 40, rotate: `${Math.round(Math.random() * 140 - 70)}deg` })
  }
  useLayoutEffect(place, [tries])
  useEffect(() => { addEventListener('resize', place); return () => removeEventListener('resize', place) })

  const no = useRef<HTMLButtonElement>(null)
  const lastDodge = useRef(0)
  const canDodge = () => tries >= DODGE_AFTER && !matchMedia('(prefers-reduced-motion: reduce)').matches

  // Slides "No" away from the pointer. It never changes the attempt counter.
  function dodge(px: number, py: number) {
    const btn = no.current, el = yes.current
    if (!btn || !el || !canDodge() || Date.now() - lastDodge.current < 400) return
    const vw = document.documentElement.clientWidth, vh = innerHeight
    const r = el.getBoundingClientRect()
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2
    const hw = (el.offsetWidth * scale) / 2 + 48, hh = (el.offsetHeight * scale) / 2 + 48
    const b = btn.getBoundingClientRect()
    const bx = b.left + b.width / 2, by = b.top + b.height / 2
    const hitsYes = (x: number, y: number) => Math.abs(x - cx) < hw && Math.abs(y - cy) < hh
    const pad = 56, width = Math.min(vw, 420), left = (vw - width) / 2
    const spots = Array.from({ length: 300 }, () => ({
      x: left + pad + Math.random() * (width - pad * 2),
      y: pad + Math.random() * (vh - pad * 2),
    })).filter(p => !hitsYes(p.x, p.y) && Math.hypot(p.x - px, p.y - py) > 110)
    // Prefer a short hop whose path doesn't cross "Yes"
    const hops = spots.filter(p => Math.hypot(p.x - bx, p.y - by) < 200 &&
      [0.25, 0.5, 0.75].every(t => !hitsYes(bx + (p.x - bx) * t, by + (p.y - by) * t)))
    const to = hops[0] ?? spots[0]
    if (!to) return
    lastDodge.current = Date.now()
    const ease = '.25s cubic-bezier(.2,.9,.3,1.05)'
    setNoStyle({ position: 'fixed', zIndex: 20, left: to.x - 38, top: to.y - 20, minWidth: 76, height: 40,
      rotate: `${(Math.random() < 0.5 ? -1 : 1) * (8 + Math.random() * 14)}deg`,
      transition: `left ${ease}, top ${ease}, rotate ${ease}` })
  }

  // Mouse only: dodge when the cursor gets close. Touch is handled on the button.
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const b = no.current?.getBoundingClientRect()
      if (e.pointerType !== 'mouse' || !b) return
      const dx = Math.max(b.left - e.clientX, 0, e.clientX - b.right)
      const dy = Math.max(b.top - e.clientY, 0, e.clientY - b.bottom)
      if (Math.hypot(dx, dy) < 40) dodge(e.clientX, e.clientY)
    }
    addEventListener('pointermove', move)
    return () => removeEventListener('pointermove', move)
  })

  if (screen === 'done') return <Celebration />
  const cat = config.cats[Math.min(tries, config.cats.length) - 1]

  return (
    <main className="min-h-dvh flex flex-col items-center justify-center px-6 py-4 text-center overflow-hidden">
      {Array.from({ length: 22 }, (_, i) => (
        <span key={i} aria-hidden className="fx heart !z-[-1] text-pink-400/50" style={{ left: `${(i * 43) % 96}%`, top: `${(i * 61) % 97}%`, fontSize: 16 + (i % 4) * 5, animationDelay: `-${i % 7}s` }}>♥</span>
      ))}

      {screen === 'intro' && (
        <div className="box w-full max-w-[340px] p-6 text-xl">
          <p>{fill(config.introMessage)}</p>
          <button className="btn mt-4 !w-32 bg-pink-500" onClick={() => setScreen('ask')}>{config.introButton}</button>
        </div>
      )}

      {screen === 'popup' && (
        <div role="dialog" aria-label={fill(config.popupTitle)} className="box w-full max-w-[340px] p-5">
          <Photo src={config.yesPhoto} label={config.yesPhotoLabel} className="mx-auto size-52" />
          <p className="mt-4 text-xl">{fill(config.popupTitle)}</p>
          <p className="mt-2">{fill(config.popupText)}</p>
          <button autoFocus className="btn yes mt-4" onClick={() => setScreen('done')}>{config.popupButton}</button>
        </div>
      )}

      {screen === 'ask' && <>
        {cat && (
          <div aria-live="polite" className="flex flex-col items-center">
            <figure key={tries} className="cat">
              <div className="box !bg-white p-2" style={{ width: 'min(240px,32dvh)', height: 'min(240px,32dvh)' }}>
                {cat.photo && <img src={cat.photo} alt="" className="size-full object-cover" />}
              </div>
              <figcaption className="mt-3 min-h-6 max-w-[320px]">{fill(cat.caption)}</figcaption>
            </figure>
            <p className="my-3 text-sm">{config.attemptsLabel} {tries}</p>
          </div>
        )}
        <div className="box w-full max-w-[340px] px-3 py-7">
          <h1 className="whitespace-pre-line text-[34px] leading-[1.15]" style={{ textShadow: '2px 2px 0 #f48fb1' }}>{fill(config.question)}</h1>
          <div className="my-6 flex h-11 justify-center gap-6">
            <button ref={yes} className="btn yes" style={{ transform: `scale(${scale})` }} onClick={() => setScreen(config.showYesPopup ? 'popup' : 'done')}>{config.yesLabel}</button>
            <button className="btn bg-[#e9122f]" style={noStyle}
              ref={no}
              onPointerDown={e => dodge(e.clientX, e.clientY)}
              // detail is 0 for keyboard presses, which still count while dodging
              onClick={e => { if (e.detail === 0 || !canDodge()) setTries(t => t + 1) }}>{config.noLabel}</button>
          </div>
          <p>Try clicking No… if you dare.</p>
        </div>
      </>}
    </main>
  )
}
