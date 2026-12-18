export type Product = { id: number; cat: string; name: string; maker: string; price: number }
export const fmt = (n: number) => n.toLocaleString('ru-RU') + ' ₽'
