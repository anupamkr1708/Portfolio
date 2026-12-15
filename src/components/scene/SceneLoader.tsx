'use client'

import dynamic from 'next/dynamic'

// Three.js is loaded only in the browser and never blocks first paint.
const GraphScene = dynamic(() => import('./GraphScene').then((m) => m.GraphScene), { ssr: false })

export function SceneLoader() {
  return <GraphScene />
}
