import { useSyncExternalStore } from 'react'

function subscribeHtmlDark(onStoreChange: () => void): () => void {
  const root = document.documentElement
  const observer = new MutationObserver(onStoreChange)
  observer.observe(root, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}

function getHtmlDark(): boolean {
  return document.documentElement.classList.contains('dark')
}

export function useIsDark(): boolean {
  return useSyncExternalStore(subscribeHtmlDark, getHtmlDark, () => false)
}
