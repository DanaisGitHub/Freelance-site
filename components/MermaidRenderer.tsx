'use client'

import { useEffect } from 'react'

export default function MermaidRenderer() {
  useEffect(() => {
    const initMermaid = async () => {
      const mermaid = (await import('mermaid')).default

      mermaid.initialize({
        startOnLoad: false,
        theme: 'dark',
        darkMode: true,
        themeVariables: {
          background: '#141414',
          primaryColor: '#3b82f6',
          primaryTextColor: '#ededed',
          primaryBorderColor: '#262626',
          lineColor: '#a1a1a1',
          fontFamily: 'Inter, sans-serif',
          fontSize: '14px',
        },
        flowchart: { htmlLabels: true, curve: 'basis' },
        sequence: { actorMargin: 50 },
      })

      await mermaid.run({ querySelector: '.mermaid' })
    }

    initMermaid()
  }, [])

  return null
}
