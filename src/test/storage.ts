const memory = new Map<string, string>()

const storage: Storage = {
  get length() {
    return memory.size
  },
  clear() {
    memory.clear()
  },
  getItem(key) {
    return memory.get(key) ?? null
  },
  setItem(key, value) {
    memory.set(key, String(value))
  },
  removeItem(key) {
    memory.delete(key)
  },
  key(index) {
    return [...memory.keys()][index] ?? null
  },
}

Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: storage,
})
