'use client'

import { useEffect } from 'react'

export default function MermaidRenderer() {
  useEffect(() => {
    let cancelled = false
    let observer: MutationObserver | null = null
    let timeoutId: number | undefined

    const initMermaid = async () => {
      const mermaid = (await import('mermaid')).default

      mermaid.initialize({
        startOnLoad: false,
        theme: 'dark',
        darkMode: true,
        themeVariables: {
          background: '#0d1117',
          primaryColor: '#00ff88',
          primaryTextColor: '#e6edf3',
          primaryBorderColor: '#1e2633',
          lineColor: '#8b949e',
          textColor: '#e6edf3',
          fontFamily: 'Inter, sans-serif',
          fontSize: '14px',
        },
        flowchart: { htmlLabels: true, curve: 'basis' },
        sequence: { actorMargin: 50 },
      })

      const renderMermaid = async () => {
        if (cancelled) return

        const elements = document.querySelectorAll('.mermaid')
        if (!elements.length) return

        await mermaid.run({ querySelector: '.mermaid' })
      }

      await renderMermaid()

      observer = new MutationObserver(() => {
        if (timeoutId) window.clearTimeout(timeoutId)
        timeoutId = window.setTimeout(() => {
          void renderMermaid()
        }, 50)
      })

      observer.observe(document.body, {
        childList: true,
        subtree: true,
      })
    }

    void initMermaid()

    return () => {
      cancelled = true
      observer?.disconnect()
      if (timeoutId) window.clearTimeout(timeoutId)
    }
  }, [])

  return null
}
