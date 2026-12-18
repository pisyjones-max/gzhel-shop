'use client'
import { useEffect, useState } from 'react'
import { useCart } from './Providers'

export default function Header() {
  const { count, setOpen } = useCart()
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const f = () => setSolid(scrollY > 40)
    f(); addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  return (
    <header className={'top' + (solid ? ' solid' : '')}>
      <a className="brand" href="#">Art City Gzhel</a>
      <nav>
        <a href="#catalog">Каталог</a><a href="#route">Маршрут по Гжели</a>
        <a href="#how">Как заказать</a><a href="#faq">Вопросы</a>
      </nav>
      <button className="cartbtn" onClick={() => setOpen(true)} aria-label="Открыть корзину">
        Корзина <b>{count}</b>
      </button>
    </header>
  )
}
