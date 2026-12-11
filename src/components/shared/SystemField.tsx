'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  depth: number
}

interface Signal {
  from: Node
  to: Node
  t: number
  speed: number
}

const NODE_COUNT_DESKTOP = 64
const NODE_COUNT_MOBILE = 28
const LINK_DISTANCE = 150
const MAX_SIGNALS = 2
const ACCENT = { r: 232, g: 98, b: 42 }

export function SystemField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let nodes: Node[] = []
    let signals: Signal[] = []
    const pointer = { x: 0, y: 0, active: false }
    let animationId = 0
    let visible = !document.hidden

    const isMobile = () => window.innerWidth < 768

    const createNodes = () => {
      const count = isMobile() ? NODE_COUNT_MOBILE : NODE_COUNT_DESKTOP
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.08,
        vy: (Math.random() - 0.5) * 0.08,
        depth: Math.random() * 0.7 + 0.3,
      }))
      signals = []
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      createNodes()
    }

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
    }

    const handleVisibility = () => {
      visible = !document.hidden
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)

    // Nearby-pair finder, used only to spawn travelling signals along a real edge.
    const findLinkedPair = (): [Node, Node] | null => {
      for (let attempt = 0; attempt < 12; attempt++) {
        const a = nodes[Math.floor(Math.random() * nodes.length)]
        if (!a) return null
        let nearest: Node | null = null
        let nearestDist = LINK_DISTANCE
        for (const b of nodes) {
          if (b === a) continue
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < nearestDist) {
            nearestDist = dist
            nearest = b
          }
        }
        if (nearest) return [a, nearest]
      }
      return null
    }

    // Static render for reduced-motion users: draw one frame, no loop, no signals.
    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height)

      const parallaxX = pointer.active ? (pointer.x - width / 2) * 0.01 : 0
      const parallaxY = pointer.active ? (pointer.y - height / 2) * 0.01 : 0

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < LINK_DISTANCE) {
            const alpha = (1 - dist / LINK_DISTANCE) * 0.075
            ctx.strokeStyle = `rgba(240, 238, 232, ${alpha})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x - parallaxX * a.depth, a.y - parallaxY * a.depth)
            ctx.lineTo(b.x - parallaxX * b.depth, b.y - parallaxY * b.depth)
            ctx.stroke()
          }
        }
      }

      nodes.forEach((node) => {
        const drawX = node.x - parallaxX * node.depth
        const drawY = node.y - parallaxY * node.depth
        const isAccent = node.depth > 0.9
        ctx.beginPath()
        ctx.arc(drawX, drawY, node.depth * 1.5, 0, Math.PI * 2)
        ctx.fillStyle = isAccent
          ? `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, ${0.5 * node.depth})`
          : `rgba(240, 238, 232, ${0.32 * node.depth})`
        ctx.fill()
      })

      // A handful of slow, quiet signals travelling along real edges — a
      // pulse in the network, not a particle effect.
      signals.forEach((signal) => {
        const x = signal.from.x + (signal.to.x - signal.from.x) * signal.t
        const y = signal.from.y + (signal.to.y - signal.from.y) * signal.t
        const fade = Math.sin(signal.t * Math.PI) // fades in, peaks mid-path, fades out
        const drawX = x - parallaxX * signal.from.depth
        const drawY = y - parallaxY * signal.from.depth

        ctx.beginPath()
        ctx.arc(drawX, drawY, 3, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, ${0.22 * fade})`
        ctx.fill()

        ctx.beginPath()
        ctx.arc(drawX, drawY, 1.3, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, ${0.65 * fade})`
        ctx.fill()
      })
    }

    if (reducedMotion) {
      drawFrame()
      return () => {
        window.removeEventListener('resize', resize)
        window.removeEventListener('pointermove', handlePointerMove)
        document.removeEventListener('visibilitychange', handleVisibility)
      }
    }

    const step = () => {
      animationId = requestAnimationFrame(step)
      if (!visible) return

      nodes.forEach((node) => {
        node.x += node.vx
        node.y += node.vy
        if (node.x < 0 || node.x > width) node.vx *= -1
        if (node.y < 0 || node.y > height) node.vy *= -1
      })

      signals = signals.filter((s) => s.t < 1)
      signals.forEach((s) => {
        s.t += s.speed
      })

      if (signals.length < MAX_SIGNALS && Math.random() < 0.01) {
        const pair = findLinkedPair()
        if (pair) {
          signals.push({
            from: pair[0],
            to: pair[1],
            t: 0,
            speed: 0.0025 + Math.random() * 0.002,
          })
        }
      }

      drawFrame()
    }

    step()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 h-full w-full"
      style={{ zIndex: 0 }}
    />
  )
}
