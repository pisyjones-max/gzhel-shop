'use client'
import { useState, type FormEvent } from 'react'

export default function LeadForm() {
  const [bad, setBad] = useState(false)
  const [busy, setBusy] = useState(false)
  const [ok, setOk] = useState(false)
  const [error, setError] = useState('')

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    if (d.phone.replace(/\D/g, '').length < 10) { setBad(true); return }
    setBad(false); setBusy(true); setError('')
    try {
      const r = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
      if (!r.ok) throw new Error()
      setOk(true)
    } catch { setError('Не получилось отправить. Попробуйте ещё раз.') }
    setBusy(false)
  }
  if (ok) return <p className="lead-ok">Спасибо! Мы перезвоним вам в ближайшее время.</p>
  return (
    <form className="f" onSubmit={submit} noValidate>
      <label>Имя<input name="name" autoComplete="name" /></label>
      <label>Телефон<input name="phone" type="tel" autoComplete="tel" placeholder="+7" className={bad ? 'bad' : ''} /></label>
      <label>Что нужно<input name="need" placeholder="Например: 10 наборов к Новому году" /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999 }} />
      {error && <span className="err">{error}</span>}
      <button className="go" type="submit" disabled={busy}>{busy ? 'Отправляем…' : 'Перезвоните мне'}</button>
    </form>
  )
}
