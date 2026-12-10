import { useCallback, useEffect, useState } from 'react'

export function readStorage<T>(key: string, fallback: () => T, validate?: (v: unknown) => v is T): T {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw !== null) {
      const parsed: unknown = JSON.parse(raw)
      if (!validate || validate(parsed)) return parsed as T
    }
  } catch {
    /* ignora dados corrompidos */
  }
  return fallback()
}

export function useLocalStorage<T>(
  key: string,
  fallback: () => T,
  validate?: (v: unknown) => v is T,
) {
  const [value, setValue] = useState<T>(() => readStorage(key, fallback, validate))

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* armazenamento indisponível */
    }
  }, [key, value])

  const reset = useCallback(() => setValue(fallback()), [fallback])
  return [value, setValue, reset] as const
}
