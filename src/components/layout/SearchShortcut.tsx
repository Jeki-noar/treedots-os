'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

/**
 * Pasang komponen ini di layout utama.
 * Mendeteksi Cmd+K (Mac) atau Ctrl+K (Windows/Linux) dan redirect ke /search.
 */
export function SearchShortcut() {
  const router = useRouter()

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        router.push('/search')
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [router])

  return null
}