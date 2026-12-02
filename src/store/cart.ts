import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { itemById } from '../data/menu'

type CartState = {
  lines: Record<string, number>
  add: (id: string) => void
  remove: (id: string) => void
  clear: () => void
}

const safeStorage = createJSONStorage(() => {
  try {
    const t = '__sd'
    localStorage.setItem(t, t)
    localStorage.removeItem(t)
    return localStorage
  } catch {
    const mem = new Map<string, string>()
    return {
      getItem: (k: string) => mem.get(k) ?? null,
      setItem: (k: string, v: string) => void mem.set(k, v),
      removeItem: (k: string) => void mem.delete(k),
    }
  }
})

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: {},
      add: (id) => set((s) => ({ lines: { ...s.lines, [id]: (s.lines[id] ?? 0) + 1 } })),
      remove: (id) =>
        set((s) => {
          const q = (s.lines[id] ?? 0) - 1
          const lines = { ...s.lines }
          if (q <= 0) delete lines[id]
          else lines[id] = q
          return { lines }
        }),
      clear: () => set({ lines: {} }),
    }),
    { name: 'saini-dhaba-plate', storage: safeStorage },
  ),
)

export function cartSummary(lines: Record<string, number>) {
  const rows = Object.entries(lines)
    .map(([id, qty]) => ({ item: itemById.get(id), qty }))
    .filter((r): r is { item: NonNullable<typeof r.item>; qty: number } => !!r.item)
  const count = rows.reduce((a, r) => a + r.qty, 0)
  const total = rows.reduce((a, r) => a + r.qty * r.item.price, 0)
  return { rows, count, total }
}

export const rupee = (n: number) => '₹' + n.toLocaleString('en-IN')
