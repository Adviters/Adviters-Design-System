import { useThemeStore } from './theme.store'

export function useBrand(): { brand: string; setBrand: (brand: string) => void } {
  const brand = useThemeStore((state) => state.brand)
  const setBrand = useThemeStore((state) => state.setBrand)
  return { brand, setBrand }
}
