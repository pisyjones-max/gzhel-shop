'use client'
import { useMemo, useState } from 'react'
import products from '@/data/products.json'
import { fmt, type Product } from '@/lib/format'
import { useCart } from './Providers'

const list = products as Product[]
const CATS = ['Все', ...Array.from(new Set(list.map(p => p.cat)))]
const PLATES: [string, string][] = [
  ['Чайники', 'Чайники и кофейники'], ['Кружки', 'Кружки и чашки'], ['Тарелки', 'Тарелки и блюда'],
  ['Сувениры', 'Сувениры и подарки'], ['Символ года', 'Символ года'],
]
const minPrice = (c: string) => Math.min(...list.filter(p => p.cat === c).map(p => p.price))

const Art = () => (
  <svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#1B3A8C" strokeWidth="1.6">
    <circle cx="50" cy="50" r="10" fill="#2F5BD1" fillOpacity=".25" />
    <path d="M50 40C42 28 46 14 50 10 54 14 58 28 50 40ZM50 60C58 72 54 86 50 90 46 86 42 72 50 60ZM40 50C28 58 14 54 10 50 14 46 28 42 40 50ZM60 50C72 42 86 46 90 50 86 54 72 58 60 50Z" />
    <circle cx="50" cy="50" r="30" strokeDasharray="2 4" /></g></svg>
)

export default function Shop() {
  const { add } = useCart()
  const [cat, setCat] = useState('Все')
  const [sort, setSort] = useState('')
  const [added, setAdded] = useState<number | null>(null)

  const items = useMemo(() => {
    const l = list.filter(p => cat === 'Все' || p.cat === cat)
    return sort ? [...l].sort((a, b) => (sort === 'asc' ? a.price - b.price : b.price - a.price)) : l
  }, [cat, sort])

  const pick = (c: string) => {
    setCat(c)
    document.getElementById('all')?.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth',
    })
  }
  const buy = (id: number) => { add(id); setAdded(id); setTimeout(() => setAdded(null), 1200) }

  return (
    <section className="light" id="catalog">
      <h2>Что можно купить</h2>
      <p className="lead">Выберите, что ищете: покажем подходящие изделия ниже.</p>
      <div className="shelf">
        {PLATES.map(([c, n]) => (
          <button key={c} onClick={() => pick(c)}><strong>{n}</strong><span>от {fmt(minPrice(c))}</span></button>
        ))}
      </div>
      <h2 className="sub" id="all">Все изделия</h2>
      <div className="tools">
        <div className="chips" role="group" aria-label="Категории">
          {CATS.map(c => <button key={c} className="chip" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <label><span className="sr">Сортировка</span>
          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="">По умолчанию</option><option value="asc">Сначала дешевле</option><option value="desc">Сначала дороже</option>
          </select></label>
      </div>
      <div className="grid" aria-live="polite">
        {items.length ? items.map(p => (
          <article className="item" key={p.id}>
            <div className="art"><Art /></div>
            <h3>{p.name}</h3><small>{p.maker}</small>
            <div className="row"><span className="price">{fmt(p.price)}</span>
              <button className="add" onClick={() => buy(p.id)}>{added === p.id ? 'Добавлено' : 'В корзину'}</button></div>
          </article>
        )) : <p className="empty">В этой категории пока ничего нет.</p>}
      </div>
      <p className="note">Названия и цены в каталоге — примеры для макета, их заменит прайс производителя.</p>
    </section>
  )
}
