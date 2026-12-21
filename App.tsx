import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { config } from './config'
import Celebration, { Photo } from './Celebration'

export default function App() {
  const [screen, setScreen] = useState<'intro' | 'ask' | 'popup' | 'done'>(config.showIntro ? 'intro' : 'ask')
  const [tries, setTries] = useState(0)
  const [scale, setScale] = useState(1)
  const [noStyle, setNoStyle] = useState<CSSProperties>({})
  const yes = useRef<HTMLButtonElement>(null)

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
    setNoStyle({ position: 'fixed', zIndex: 20, left: x - 38, top: y - 20, width: 76, height: 40, rotate: `${Math.round(Math.random() * 140 - 70)}deg` })
  }
  useLayoutEffect(place, [tries])
  useEffect(() => { addEventListener('resize', place); return () => removeEventListener('resize', place) })

  if (screen === 'done') return <Celebration />
  const cat = config.cats[Math.min(tries, config.cats.length) - 1]

  return (
    <main className="min-h-dvh flex flex-col items-center justify-center px-6 py-4 text-center overflow-hidden">
      {Array.from({ length: 22 }, (_, i) => (
        <span key={i} aria-hidden className="fx heart !z-[-1] text-pink-400/50" style={{ left: `${(i * 43) % 96}%`, top: `${(i * 61) % 97}%`, fontSize: 16 + (i % 4) * 5, animationDelay: `-${i % 7}s` }}>♥</span>
      ))}

      {screen === 'intro' && (
        <div className="box w-full max-w-[340px] p-6 text-xl">
          <p>Hi {config.name}, I want to ask you something…</p>
          <button className="btn mt-4 !w-32 bg-pink-500" onClick={() => setScreen('ask')}>Proceed</button>
        </div>
      )}

      {screen === 'popup' && (
        <div role="dialog" aria-label="You said yes" className="box w-full max-w-[340px] p-5">
          <Photo src={config.yesPhoto} label="Happy cat" className="mx-auto size-52" />
          <p className="mt-4 text-xl">I knew you would say yes!</p>
          <p className="mt-2">You can’t resist this, baby!</p>
          <button autoFocus className="btn yes mt-4" onClick={() => setScreen('done')}>Proceed</button>
        </div>
      )}

      {screen === 'ask' && <>
        {cat && (
          <div aria-live="polite" className="flex flex-col items-center">
            <figure key={tries} className="cat">
              <div className="box !bg-white p-2" style={{ width: 'min(240px,32dvh)', height: 'min(240px,32dvh)' }}>
                {cat.photo ? <img src={cat.photo} alt="" className="size-full object-cover" />
                  : <div className="grid size-full place-content-center bg-pink-100"><span className="text-8xl">{cat.emoji}</span><small>cat placeholder</small></div>}
              </div>
              <figcaption className="mt-3 h-6 whitespace-nowrap">{cat.caption}</figcaption>
            </figure>
            <p className="my-3 text-sm">Attempts: {tries}</p>
          </div>
        )}
        <div className="box w-full max-w-[340px] px-3 py-7">
          <h1 className="text-[34px] leading-[1.15]" style={{ textShadow: '2px 2px 0 #f48fb1' }}>BABIII, WILL<br />YOU BE MY<br />VALENTINE?</h1>
          <div className="my-6 flex h-11 justify-center gap-6">
            <button ref={yes} className="btn yes" style={{ transform: `scale(${scale})` }} onClick={() => setScreen(config.showYesPopup ? 'popup' : 'done')}>Yes</button>
            <button className="btn bg-[#e9122f]" style={noStyle} onClick={() => setTries(t => t + 1)}>No</button>
          </div>
          <p>Try clicking No… if you dare.</p>
        </div>
      </>}
    </main>
  )
}
