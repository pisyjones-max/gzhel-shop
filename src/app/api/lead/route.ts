import { sendTelegram } from '@/lib/telegram'

export async function POST(req: Request) {
  let b: any
  try { b = await req.json() } catch { return Response.json({ error: 'bad request' }, { status: 400 }) }
  if (b?.website) return Response.json({ ok: true })
  const phone = String(b?.phone ?? '').trim().slice(0, 30)
  if (phone.replace(/\D/g, '').length < 10) return Response.json({ error: 'invalid' }, { status: 400 })
  const name = String(b?.name ?? '').trim().slice(0, 100)
  const need = String(b?.need ?? '').trim().slice(0, 500)
  const sent = await sendTelegram(`Заявка: подарок / заказ для компании\n\n${name || 'без имени'}, ${phone}\n${need || '—'}`)
  return Response.json({ ok: true, sent })
}
