import { useEffect, useRef } from 'react'
import { config, fill } from './config'

export function Photo({ src, label, className = '' }: { src: string; label: string; className?: string }) {
  return (
    <div className={`box !bg-white p-2 ${className}`}>
      {src ? <img src={src} alt={label} className="block w-full h-full object-cover" />
        : <div className="grid h-full place-items-center bg-pink-100 text-center text-base p-2">{config.photoPlaceholder}<br />{label}</div>}
    </div>
  )
}

const colors = ['#ff2e88', '#ffd60a', '#2ec4ff', '#4ade50', '#9b5de5', '#ff7b00']

export default function Celebration() {
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => { scrollTo(0, 0); title.current?.focus({ preventScroll: true }) }, [])
  return (
    <main className="mx-auto max-w-[390px] px-4 py-6">
      {Array.from({ length: 90 }, (_, i) => (
        <i key={i} aria-hidden className="fx confetti" style={{ left: `${(i * 61.8) % 100}%`, background: colors[i % 6], animationDelay: `${((i * 17) % 90) * 0.027}s` }} />
      ))}
      {Array.from({ length: 36 }, (_, i) => (
        <span key={i} aria-hidden className="fx rise" style={{ left: `${(i * 29) % 94}%`, fontSize: 18 + (i % 3) * 6, animationDelay: `${2 + (i % 18) * 0.35}s`, animationIterationCount: 2 }}>❤️</span>
      ))}
      <div className="box px-5 py-7 text-center">
        <h1 ref={title} tabIndex={-1} className="text-2xl leading-snug outline-none">{fill(config.thankYou)}<br />{fill(config.greeting)}</h1>
        <p className="mt-4 text-base">{fill(config.intro)}</p>
        <div className="mt-6 space-y-7">
          {config.photos.map((p, i) => (
            <figure key={i}>
              <Photo src={p.src} label={p.caption} className={p.src ? '' : 'aspect-[3/4]'} />
              {p.caption && <figcaption className="mt-3">{fill(p.caption)}</figcaption>}
            </figure>
          ))}
        </div>
        <section className="box mt-8 px-4 py-5">
          <h2 className="text-xl">{fill(config.letterHeading)}</h2>
          <p className="mt-2 whitespace-pre-line leading-relaxed">{fill(config.letterGreeting)}{'\n'}{fill(config.letter)}</p>
        </section>
      </div>
    </main>
  )
}
