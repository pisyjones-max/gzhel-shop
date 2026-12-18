'use client'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { v.pause(); return }
    let busy = false
    const restart = () => { v.currentTime = 0; v.play().catch(() => {}); v.classList.remove('out'); busy = false }
    const onTime = () => {
      if (!busy && v.duration && v.currentTime > v.duration - 0.7) {
        busy = true; v.classList.add('out'); setTimeout(restart, 750)
      }
    }
    v.addEventListener('timeupdate', onTime)
    v.addEventListener('ended', restart)
    return () => { v.removeEventListener('timeupdate', onTime); v.removeEventListener('ended', restart) }
  }, [])
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Синий фарфор из Гжели — домой</h1>
        <p>Чайники, кружки, тарелки и сувениры, расписанные вручную. Привезём по России и расскажем, куда поехать в самой Гжели.</p>
        <div className="actions">
          <a className="btn main" href="#catalog">Смотреть каталог</a>
          <a className="btn alt" href="#route">Маршрут по Гжели</a>
        </div>
      </div>
      <div className="hero-video">
        <video ref={ref} autoPlay muted playsInline preload="auto" poster="/hero-poster.jpg"
          aria-label="Девушка с гжельской росписью в волосах и на платье, волосы развеваются на ветру">
          <source src="/hero.mp4" type="video/mp4" />
        </video>
      </div>
    </section>
  )
}
