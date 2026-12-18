'use client'
import { useState, type FormEvent } from 'react'
import products from '@/data/products.json'
import { fmt, type Product } from '@/lib/format'
import { useCart } from './Providers'

const list = products as Product[]
const SHIP = ['СДЭК', 'Пункт выдачи Ozon', 'Пункт выдачи Яндекса', 'Курьер по Гжели', 'Самовывоз в Гжели']

export default function CartDrawer() {
  const { cart, total, open, setOpen, inc, dec, remove, clear } = useCart()
  const [bad, setBad] = useState<string[]>([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState('')
  const [copied, setCopied] = useState(false)
  const ids = Object.keys(cart)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = e.currentTarget
    const d = Object.fromEntries(new FormData(f)) as Record<string, string>
    const wrong = ['name', 'phone', 'city'].filter(k => !d[k]?.trim() || (k === 'phone' && d.phone.replace(/\D/g, '').length < 10))
    setBad(wrong); setError('')
    if (wrong.length) { (f.elements.namedItem(wrong[0]) as HTMLElement)?.focus(); return }
    const lines = ids.map(id => { const p = list.find(x => x.id === +id)!; return `${p.name} × ${cart[id]} — ${fmt(p.price * cart[id])}` })
    const text = `Заказ Art City Gzhel\n${lines.join('\n')}\nИтого: ${fmt(total)}\n\n${d.name}, ${d.phone}\n${d.city}, ${d.ship}`
    setBusy(true)
    try {
      const r = await fetch('/api/order', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ form: d, items: ids.map(id => ({ id: +id, qty: cart[id] })), website: d.website }),
      })
      if (!r.ok) throw new Error()
      setDone(text); clear()
    } catch { setError('Не удалось отправить заказ. Попробуйте ещё раз или позвоните нам.') }
    setBusy(false)
  }

  return (
    <>
      <div className={'veil' + (open ? ' on' : '')} onClick={() => setOpen(false)} />
      <aside className={'drawer' + (open ? ' on' : '')} aria-label="Корзина" aria-hidden={!open}>
        <div className="dh"><h2>Корзина</h2><button className="x" onClick={() => setOpen(false)} aria-label="Закрыть">×</button></div>
        {done ? (
          <div className="done"><strong>Заказ принят</strong>
            <p>Менеджер свяжется с вами, чтобы подтвердить доставку и оплату.</p><pre>{done}</pre>
            <button className="go" onClick={() => { navigator.clipboard?.writeText(done); setCopied(true) }}>{copied ? 'Скопировано' : 'Скопировать заказ'}</button>
          </div>
        ) : (
          <>
            <div className="dbody">
              {ids.length ? ids.map(id => { const p = list.find(x => x.id === +id)!, q = cart[id]; return (
                <div className="line" key={id}>
                  <strong>{p.name}</strong><span>{fmt(p.price * q)}</span>
                  <div className="qty"><button onClick={() => dec(+id)} aria-label="Меньше">−</button><span>{q}</span><button onClick={() => inc(+id)} aria-label="Больше">+</button></div>
                  <button className="rm" onClick={() => remove(+id)}>Убрать</button>
                </div>) })
              : <p style={{ padding: '24px 0', color: 'var(--mut)' }}>Корзина пуста. Выберите что-нибудь в каталоге.</p>}
            </div>
            {ids.length > 0 && (
              <div className="dfoot">
                <div className="sum"><span>Итого</span><strong>{fmt(total)}</strong></div>
                <form className="f" onSubmit={submit} noValidate>
                  <label>Имя<input name="name" autoComplete="name" className={bad.includes('name') ? 'bad' : ''} /></label>
                  <label>Телефон<input name="phone" type="tel" autoComplete="tel" placeholder="+7" className={bad.includes('phone') ? 'bad' : ''} /></label>
                  <label>Город<input name="city" autoComplete="address-level2" className={bad.includes('city') ? 'bad' : ''} /></label>
                  <label>Доставка<select name="ship">{SHIP.map(s => <option key={s}>{s}</option>)}</select></label>
                  <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999 }} />
                  {error && <span className="err">{error}</span>}
                  <button className="go" type="submit" disabled={busy}>{busy ? 'Отправляем…' : 'Оформить заказ'}</button>
                  <small style={{ color: 'var(--mut)' }}>Стоимость доставки менеджер подтвердит по телефону.</small>
                </form>
              </div>
            )}
          </>
        )}
      </aside>
    </>
  )
}
