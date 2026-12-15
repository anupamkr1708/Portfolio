'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

/**
 * A fixed 3D "document graph". Points are documents grouped into topic clusters; thin edges link near neighbours.
 * Every few seconds a query pulse starts at one node, a wave travels outward, and the nearest nodes are lit in
 * ember as the retrieved evidence. Ember is used for nothing else on the page, so the colour always means "retrieved".
 */

const VERT_COMMON = /* glsl */ `
  uniform float uTime;
  uniform float uRadius;
  uniform float uPulse;
  uniform vec3 uOrigin;

  float waveHeat(vec3 p) {
    float d = distance(p, uOrigin);
    float x = (d - uRadius) * 1.5;
    float front = exp(-x * x);
    float behind = step(d, uRadius) * exp(-(uRadius - d) * 0.45) * 0.38;
    return (front + behind) * uPulse;
  }
`

const POINT_VERT = /* glsl */ `
  ${VERT_COMMON}
  uniform float uPx;
  attribute float aSize;
  attribute float aRank;
  attribute float aSeed;
  varying float vHeat;
  varying float vRank;
  varying float vDepth;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float heat = waveHeat(position);
    float retrieved = aRank * step(distance(position, uOrigin), uRadius) * uPulse;
    float twinkle = 0.88 + 0.12 * sin(uTime * 1.3 + aSeed * 40.0);
    vHeat = heat;
    vRank = retrieved;
    vDepth = clamp((-mv.z - 5.0) / 16.0, 0.0, 1.0);
    gl_PointSize = (aSize * twinkle + heat * 5.0 + retrieved * 8.0) * uPx * (11.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`

const POINT_FRAG = /* glsl */ `
  uniform vec3 uBase;
  uniform vec3 uEmber;
  uniform float uDim;
  varying float vHeat;
  varying float vRank;
  varying float vDepth;

  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    float core = smoothstep(0.5, 0.0, r);
    float heatMix = clamp(vHeat * 1.15 + vRank, 0.0, 1.0);
    vec3 col = mix(uBase, uEmber, heatMix);
    float a = (0.28 + 0.72 * core) * (1.0 - vDepth * 0.5) * (0.78 + vHeat * 0.7 + vRank * 0.6);
    gl_FragColor = vec4(col, a * uDim);
  }
`

const LINE_VERT = /* glsl */ `
  ${VERT_COMMON}
  varying float vHeat;
  varying float vDepth;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vHeat = waveHeat(position);
    vDepth = clamp((-mv.z - 5.0) / 16.0, 0.0, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`

const LINE_FRAG = /* glsl */ `
  uniform vec3 uBase;
  uniform vec3 uEmber;
  uniform float uDim;
  varying float vHeat;
  varying float vDepth;

  void main() {
    float h = clamp(vHeat, 0.0, 1.0);
    vec3 col = mix(uBase, uEmber, h);
    float a = (0.17 + h * 0.6) * (1.0 - vDepth * 0.55);
    gl_FragColor = vec4(col, a * uDim);
  }
`

function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export function GraphScene() {
  const mountRef = useRef<HTMLDivElement>(null)
  const pausedRef = useRef(false)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(query.matches)
    if (query.matches) setPaused(true)
    const onChange = (e: MediaQueryListEvent) => {
      setReduced(e.matches)
      setPaused(e.matches)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'high-performance' })
    } catch {
      return // No WebGL: the CSS background still renders.
    }

    const isSmall = () => window.innerWidth < 768
    const rand = mulberry32(1708)
    const gauss = () => Math.sqrt(-2 * Math.log(rand() + 1e-9)) * Math.cos(2 * Math.PI * rand())

    // ---- Build the document graph -------------------------------------------------------------
    const COUNT = isSmall() ? 620 : 1500
    const CLUSTERS = 9
    const centers: THREE.Vector3[] = Array.from({ length: CLUSTERS }, () => {
      const v = new THREE.Vector3(gauss(), gauss() * 0.8, gauss()).normalize()
      return v.multiplyScalar(2.2 + rand() * 4.2)
    })
    const sigma = centers.map(() => 0.9 + rand() * 0.9)

    const pos = new Float32Array(COUNT * 3)
    const size = new Float32Array(COUNT)
    const seed = new Float32Array(COUNT)
    const rank = new Float32Array(COUNT)

    for (let i = 0; i < COUNT; i++) {
      const stray = rand() < 0.14
      let x: number, y: number, z: number
      if (stray) {
        const v = new THREE.Vector3(gauss(), gauss(), gauss()).normalize().multiplyScalar(2 + rand() * 7.5)
        x = v.x
        y = v.y
        z = v.z
      } else {
        const c = Math.floor(rand() * CLUSTERS)
        x = centers[c].x + gauss() * sigma[c]
        y = centers[c].y + gauss() * sigma[c] * 0.85
        z = centers[c].z + gauss() * sigma[c]
      }
      pos.set([x, y, z], i * 3)
      size[i] = 2.6 + Math.pow(rand(), 3) * 5.5
      seed[i] = rand()
    }

    // Edges: each node links to its three nearest neighbours inside a radius (spatial hash, no O(n^2) sort).
    const LINK = 1.4
    const cell = (v: number) => Math.floor(v / LINK)
    const grid = new Map<string, number[]>()
    for (let i = 0; i < COUNT; i++) {
      const key = `${cell(pos[i * 3])},${cell(pos[i * 3 + 1])},${cell(pos[i * 3 + 2])}`
      const bucket = grid.get(key)
      if (bucket) bucket.push(i)
      else grid.set(key, [i])
    }
    const seen = new Set<number>()
    const edgePos: number[] = []
    for (let i = 0; i < COUNT; i++) {
      const cx = cell(pos[i * 3]), cy = cell(pos[i * 3 + 1]), cz = cell(pos[i * 3 + 2])
      const near: { j: number; d: number }[] = []
      for (let dx = -1; dx <= 1; dx++)
        for (let dy = -1; dy <= 1; dy++)
          for (let dz = -1; dz <= 1; dz++) {
            const bucket = grid.get(`${cx + dx},${cy + dy},${cz + dz}`)
            if (!bucket) continue
            for (const j of bucket) {
              if (j === i) continue
              const d = Math.hypot(pos[i * 3] - pos[j * 3], pos[i * 3 + 1] - pos[j * 3 + 1], pos[i * 3 + 2] - pos[j * 3 + 2])
              if (d < LINK) near.push({ j, d })
            }
          }
      near.sort((a, b) => a.d - b.d)
      for (const { j } of near.slice(0, 3)) {
        const id = Math.min(i, j) * COUNT + Math.max(i, j)
        if (seen.has(id)) continue
        seen.add(id)
        edgePos.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2])
      }
    }

    // ---- Three.js objects ---------------------------------------------------------------------
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 80)
    const group = new THREE.Group()
    scene.add(group)

    const uniforms = {
      uTime: { value: 0 },
      uRadius: { value: -10 },
      uPulse: { value: 0 },
      uOrigin: { value: new THREE.Vector3() },
      uPx: { value: 1 },
      uDim: { value: 1 },
      uBase: { value: new THREE.Color('#9fb0ff') },
      uEmber: { value: new THREE.Color('#ffb067') },
    }

    const pointGeo = new THREE.BufferGeometry()
    pointGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    pointGeo.setAttribute('aSize', new THREE.BufferAttribute(size, 1))
    pointGeo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
    pointGeo.setAttribute('aRank', new THREE.BufferAttribute(rank, 1))
    const pointMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: POINT_VERT,
      fragmentShader: POINT_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    group.add(new THREE.Points(pointGeo, pointMat))

    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(edgePos), 3))
    const lineMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: LINE_VERT,
      fragmentShader: LINE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    group.add(new THREE.LineSegments(lineGeo, lineMat))

    // Query rays: origin -> each retrieved node, drawn while a pulse is active.
    const K = 9
    const rayGeo = new THREE.BufferGeometry()
    rayGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(K * 6), 3))
    const rayMat = new THREE.LineBasicMaterial({
      color: 0xffb067,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    group.add(new THREE.LineSegments(rayGeo, rayMat))

    // ---- Pulse logic --------------------------------------------------------------------------
    const PULSE_SECONDS = 4.6
    const GAP_SECONDS = 1.4
    const R_MAX = 11
    let pulseT = 0 // 0..1 while active
    let gap = 0.6
    let active = false

    const startPulse = () => {
      let origin = Math.floor(rand() * COUNT)
      for (let tries = 0; tries < 12; tries++) {
        const c = Math.floor(rand() * COUNT)
        if (Math.hypot(pos[c * 3], pos[c * 3 + 1], pos[c * 3 + 2]) < 6) {
          origin = c
          break
        }
      }
      const o = new THREE.Vector3(pos[origin * 3], pos[origin * 3 + 1], pos[origin * 3 + 2])
      uniforms.uOrigin.value.copy(o)

      const ranked: { i: number; d: number }[] = []
      for (let i = 0; i < COUNT; i++) {
        if (i === origin) continue
        ranked.push({ i, d: Math.hypot(pos[i * 3] - o.x, pos[i * 3 + 1] - o.y, pos[i * 3 + 2] - o.z) })
      }
      ranked.sort((a, b) => a.d - b.d)
      rank.fill(0)
      const rayAttr = rayGeo.getAttribute('position') as THREE.BufferAttribute
      ranked.slice(0, K).forEach(({ i }, n) => {
        rank[i] = 1
        rayAttr.setXYZ(n * 2, o.x, o.y, o.z)
        rayAttr.setXYZ(n * 2 + 1, pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2])
      })
      rayAttr.needsUpdate = true
      ;(pointGeo.getAttribute('aRank') as THREE.BufferAttribute).needsUpdate = true
      pulseT = 0
      active = true
    }

    const applyPulse = () => {
      uniforms.uRadius.value = pulseT * R_MAX
      const fadeIn = Math.min(1, pulseT * 7)
      const fadeOut = 1 - smoothstep(0.72, 1, pulseT)
      uniforms.uPulse.value = active ? fadeIn * fadeOut : 0
      rayMat.opacity = active ? 0.5 * smoothstep(0.1, 0.32, pulseT) * fadeOut : 0
    }

    // ---- Layout, scroll, pointer --------------------------------------------------------------
    const pointer = { x: 0, y: 0 }
    let scrollSmooth = 0
    const readScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      return Math.min(1, Math.max(0, window.scrollY / max))
    }

    const resize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, isSmall() ? 1.5 : 1.75)
      renderer.setPixelRatio(dpr)
      renderer.setSize(w, h)
      uniforms.uPx.value = dpr
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      group.position.x = w > 960 ? 3.1 : w > 640 ? 1.2 : 0
      group.scale.setScalar(w > 960 ? 1 : 0.85)
    }

    renderer.setClearColor(0x000000, 0)
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'
    mount.appendChild(renderer.domElement)
    resize()

    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    const onContextLost = (e: Event) => e.preventDefault()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointer, { passive: true })
    renderer.domElement.addEventListener('webglcontextlost', onContextLost)

    // Reduced motion / paused users get a still frame with a retrieval already in flight.
    startPulse()
    pulseT = 0.52

    let frame = 0
    let last = performance.now()
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      if (document.hidden) {
        last = now
        return
      }
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const frozen = pausedRef.current

      if (!frozen) {
        uniforms.uTime.value += dt
        if (active) {
          pulseT += dt / PULSE_SECONDS
          if (pulseT >= 1) {
            active = false
            gap = GAP_SECONDS
          }
        } else {
          gap -= dt
          if (gap <= 0) startPulse()
        }
      }
      applyPulse()

      const s = frozen ? scrollSmooth : readScroll()
      scrollSmooth += (s - scrollSmooth) * (frozen ? 0 : 0.06)
      const t = uniforms.uTime.value

      group.rotation.y = t * 0.03 + scrollSmooth * 1.7
      group.rotation.x = 0.16 + scrollSmooth * 0.4
      group.position.y = scrollSmooth * 1.4

      const targetZ = 13.5 - smoothstep(0, 1, scrollSmooth) * 4.5
      camera.position.z += (targetZ - camera.position.z) * 0.05
      if (!frozen) {
        camera.position.x += (pointer.x * 0.9 - camera.position.x) * 0.035
        camera.position.y += (-pointer.y * 0.6 - camera.position.y) * 0.035
      }
      camera.lookAt(0, 0, 0)

      // Full strength in the hero, calmer (but clearly visible) behind the reading sections.
      uniforms.uDim.value = 1 - 0.38 * smoothstep(0.0, 0.12, scrollSmooth)

      renderer.render(scene, camera)
    }
    camera.position.set(0, 0, 13.5)
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointer)
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost)
      pointGeo.dispose()
      lineGeo.dispose()
      rayGeo.dispose()
      pointMat.dispose()
      lineMat.dispose()
      rayMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <>
      <div
        ref={mountRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(60% 55% at 72% 38%, rgba(70,86,170,0.20), transparent 70%), radial-gradient(40% 40% at 12% 90%, rgba(60,70,130,0.12), transparent 70%)',
        }}
      />
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full border border-line bg-ink/70 px-3 py-1.5 text-xs text-muted backdrop-blur transition-colors hover:border-line-strong hover:text-bone md:bottom-6 md:right-6"
      >
        <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${paused ? 'bg-dim' : 'bg-ember'}`} />
        {paused ? 'Resume background motion' : 'Pause background motion'}
        {reduced && <span className="sr-only"> (reduced motion is on)</span>}
      </button>
    </>
  )
}
