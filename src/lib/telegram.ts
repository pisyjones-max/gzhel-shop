// Отправка сообщения менеджеру. Если сервер не достаёт до api.telegram.org,
// задайте TG_API_BASE (и при необходимости TG_RELAY_KEY) в .env.local, как у «Платформы».
const BASE = (process.env.TG_API_BASE || 'https://api.telegram.org').replace(/\/+$/, '')
const RELAY_KEY = process.env.TG_RELAY_KEY || ''

export async function sendTelegram(text: string): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chat = process.env.TELEGRAM_CHAT_ID
  if (!token || !chat) {
    console.warn('[telegram] TELEGRAM_BOT_TOKEN/TELEGRAM_CHAT_ID не заданы, сообщение не отправлено:\n' + text)
    return false
  }
  try {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' }
    if (RELAY_KEY) headers['x-relay-key'] = RELAY_KEY
    const r = await fetch(`${BASE}/bot${token}/sendMessage`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ chat_id: chat, text }),
      signal: AbortSignal.timeout(8000),
    })
    return r.ok
  } catch (e) {
    console.error('[telegram] ошибка отправки', e)
    return false
  }
}
