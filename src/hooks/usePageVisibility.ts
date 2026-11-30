import { useEffect, useState } from 'react'

/** Devuelve `true` cuando la pestaña del navegador está visible. */
export function usePageVisibility(): boolean {
  const [visible, setVisible] = useState(() =>
    typeof document !== 'undefined' ? !document.hidden : true,
  )

  useEffect(() => {
    function handleChange() {
      setVisible(!document.hidden)
    }
    document.addEventListener('visibilitychange', handleChange)
    return () => document.removeEventListener('visibilitychange', handleChange)
  }, [])

  return visible
}
