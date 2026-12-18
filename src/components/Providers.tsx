'use client'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import products from '@/data/products.json'
import type { Product } from '@/lib/format'

type Cart = Record<string, number>
type Ctx = {
  cart: Cart; count: number; total: number; open: boolean
  setOpen: (v: boolean) => void
  add: (id: number) => void; inc: (id: number) => void; dec: (id: number) => void
  remove: (id: number) => void; clear: () => void
}
const C = createContext<Ctx | null>(null)
export const useCart = () => {
  const c = useContext(C)
  if (!c) throw new Error('useCart вне Providers')
  return c
}
const list = products as Product[]

export default function Providers({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>({})
  const [open, setOpen] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try { setCart(JSON.parse(localStorage.getItem('gz-cart') || '{}')) } catch {}
    setReady(true)
  }, [])
  useEffect(() => {
    if (ready) try { localStorage.setItem('gz-cart', JSON.stringify(cart)) } catch {}
  }, [cart, ready])
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [])

  const set = (id: number, fn: (q: number) => number) =>
    setCart(c => {
      const q = fn(c[id] || 0)
      const n = { ...c }
      if (q <= 0) delete n[id]; else n[id] = q
      return n
    })
  const total = Object.entries(cart).reduce((s, [id, q]) => s + (list.find(p => p.id === +id)?.price || 0) * q, 0)
  const count = Object.values(cart).reduce((s, q) => s + q, 0)

  return (
    <C.Provider value={{
      cart, count, total, open, setOpen,
      add: id => set(id, q => q + 1), inc: id => set(id, q => q + 1), dec: id => set(id, q => q - 1),
      remove: id => set(id, () => 0), clear: () => setCart({}),
    }}>{children}</C.Provider>
  )
}
