import products from '@/data/products.json'
import { fmt, type Product } from '@/lib/format'
import { sendTelegram } from '@/lib/telegram'

const list = products as Product[]
const phoneOk = (p: string) => p.replace(/\D/g, '').length >= 10

export async function POST(req: Request) {
  let b: any
  try { b = await req.json() } catch { return Response.json({ error: 'bad request' }, { status: 400 }) }
  if (b?.website) return Response.json({ ok: true }) // ловушка для ботов
  const f = b?.form ?? {}
  const name = String(f.name ?? '').trim().slice(0, 100)
  const phone = String(f.phone ?? '').trim().slice(0, 30)
  const city = String(f.city ?? '').trim().slice(0, 100)
  const ship = String(f.ship ?? '').slice(0, 60)
  if (!name || !phone || !city || !phoneOk(phone) || !Array.isArray(b?.items) || !b.items.length)
    return Response.json({ error: 'invalid' }, { status: 400 })

  // Цены берём на сервере, а не от клиента
  let total = 0
  const lines: string[] = []
  for (const it of b.items.slice(0, 50)) {
    const p = list.find(x => x.id === Number(it.id))
    const qty = Math.min(Math.max(Math.floor(Number(it.qty)) || 0, 1), 50)
    if (!p) continue
    total += p.price * qty
    lines.push(`— ${p.name} × ${qty} = ${fmt(p.price * qty)}`)
  }
  if (!lines.length) return Response.json({ error: 'empty' }, { status: 400 })

  const text = `Новый заказ Art City Gzhel\n\n${name}, ${phone}\n${city}, ${ship}\n\n${lines.join('\n')}\n\nИтого: ${fmt(total)}`
  const sent = await sendTelegram(text)
  return Response.json({ ok: true, sent, total })
}
