/**
 * A pure, hook-free scene: one example question moving through AetherCV. `stage` selects how far it has progressed:
 * 0 idle · 1 routed · 2 retrieved · 3 expanded over the paper graph · 4 answered with citations.
 * Ember marks retrieved evidence, matching the colour meaning used by the 3D background.
 */

const INK = '#070a12'
const BONE = '#e9ecf4'
const MUTED = '#a3acc2'
const DIM = '#7b84a0'
const IRIS = '#9aaaff'
const EMBER = '#ffb067'
const LINE = 'rgba(166,184,255,0.16)'
const LINE_STRONG = 'rgba(166,184,255,0.38)'
const SERIF = "'Newsreader Variable', Georgia, serif"
const SANS = "'IBM Plex Sans Variable', system-ui, sans-serif"

function rng(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// ---- A small, deterministic paper graph -------------------------------------------------------------------------
const GRAPH = (() => {
  const r = rng(7)
  const centers = [
    [230, 520],
    [400, 450],
    [610, 560],
    [770, 450],
    [420, 700],
    [700, 720],
  ]
  const nodes = Array.from({ length: 46 }, (_, i) => {
    const [cx, cy] = centers[i % centers.length]
    const jitter = () => (r() + r() + r() - 1.5) * 150
    return { x: Math.min(905, Math.max(90, cx + jitter())), y: Math.min(810, Math.max(395, cy + jitter() * 0.8)), s: 4 + r() * 3.5 }
  })
  const edges: [number, number][] = []
  nodes.forEach((a, i) => {
    nodes
      .map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y) }))
      .filter((o) => o.j > i && o.d < 150)
      .sort((p, q) => p.d - q.d)
      .slice(0, 2)
      .forEach((o) => edges.push([i, o.j]))
  })
  const q = { x: 520, y: 520 }
  const byDist = nodes.map((n, i) => ({ i, d: Math.hypot(n.x - q.x, n.y - q.y) })).sort((a, b) => a.d - b.d)
  const seeds = byDist.slice(0, 5).map((o) => o.i)
  const near = new Set<number>()
  edges.forEach(([a, b]) => {
    if (seeds.includes(a) && !seeds.includes(b)) near.add(b)
    if (seeds.includes(b) && !seeds.includes(a)) near.add(a)
  })
  const expanded = [...near].sort((a, b) => Math.hypot(nodes[a].x - q.x, nodes[a].y - q.y) - Math.hypot(nodes[b].x - q.x, nodes[b].y - q.y)).slice(0, 4)
  const lit = new Set([...seeds, ...expanded])
  const litEdges = edges.filter(([a, b]) => lit.has(a) && lit.has(b) && (seeds.includes(a) || seeds.includes(b)))
  return { nodes, edges, q, seeds, expanded, litEdges }
})()

const STAGES = [
  { n: 1, title: 'Route', note: 'semantic router' },
  { n: 2, title: 'Retrieve', note: 'FAISS + BM25, RRF fusion' },
  { n: 3, title: 'Expand', note: 'two-hop graph, bounded' },
  { n: 4, title: 'Answer', note: 'evidence-only, cited' },
]
const CARD_X = [48, 432, 816, 1200]
const LINES = [0.92, 1, 0.84, 0.97, 0.6]
const SOURCES = [0.78, 0.66, 0.84]

export function QueryFlowScene({ stage }: { stage: number }) {
  const t = (ms = 600) => ({ transition: `opacity ${ms}ms ease, fill ${ms}ms ease, stroke ${ms}ms ease` })
  const { nodes, edges, q, seeds, expanded, litEdges } = GRAPH

  return (
    <svg
      viewBox="0 0 1600 900"
      role="img"
      aria-label="Animated example: a question is routed, retrieved with hybrid search, expanded across the paper graph, and answered with citations."
      className="block h-full w-full"
      fontFamily={SANS}
    >
      <title>AetherCV query flow</title>

      {/* Query */}
      <rect x="48" y="36" width="1504" height="104" rx="16" fill="rgba(7,10,18,0.5)" stroke={stage >= 1 ? LINE_STRONG : LINE} style={t()} />
      <text x="84" y="74" fontSize="22" fill={DIM}>
        Example question
      </text>
      <text x="84" y="118" fontSize="38" fill={BONE}>
        How do recent methods segment objects without class-specific training?
      </text>

      {/* Stage cards */}
      {STAGES.map((s, i) => {
        const active = stage === s.n
        const done = stage > s.n
        return (
          <g key={s.n}>
            <rect
              x={CARD_X[i]}
              y="176"
              width="352"
              height="124"
              rx="16"
              fill={active ? 'rgba(154,170,255,0.12)' : 'rgba(7,10,18,0.45)'}
              stroke={active ? IRIS : done ? LINE_STRONG : LINE}
              strokeWidth={active ? 2 : 1.2}
              style={{ ...t(), opacity: stage === 0 ? 0.6 : active || done ? 1 : 0.55 }}
            />
            <circle cx={CARD_X[i] + 44} cy="238" r="20" fill={active || done ? IRIS : 'none'} stroke={IRIS} strokeOpacity={active || done ? 1 : 0.5} style={t()} />
            <text x={CARD_X[i] + 44} y="246" fontSize="22" fontWeight="600" textAnchor="middle" fill={active || done ? INK : MUTED} style={t()}>
              {s.n}
            </text>
            <text x={CARD_X[i] + 82} y="234" fontSize="36" fill={BONE} fontFamily={SERIF} style={{ ...t(), opacity: stage === 0 || active || done ? 1 : 0.6 }}>
              {s.title}
            </text>
            <text x={CARD_X[i] + 82} y="272" fontSize="23" fill={MUTED} style={{ ...t(), opacity: stage === 0 || active || done ? 1 : 0.6 }}>
              {s.note}
            </text>
            {i < 3 && (
              <path d={`M${CARD_X[i] + 360} 238 h16 m-6 -7 l7 7 l-7 7`} fill="none" stroke={stage > s.n ? IRIS : DIM} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={t()} />
            )}
          </g>
        )
      })}

      {/* Graph panel */}
      <rect x="48" y="336" width="900" height="516" rx="16" fill="rgba(7,10,18,0.4)" stroke={LINE} />
      <text x="80" y="376" fontSize="24" fill={DIM}>
        Paper graph
      </text>

      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke={IRIS} strokeOpacity={stage === 0 ? 0.14 : 0.2} strokeWidth="1.2" />
      ))}
      {litEdges.map(([a, b], i) => (
        <line
          key={`l${i}`}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke={EMBER}
          strokeWidth="2.4"
          style={{ ...t(700), opacity: stage >= 3 ? 0.85 : 0 }}
        />
      ))}
      {nodes.map((n, i) => {
        const seed = seeds.includes(i)
        const exp = expanded.includes(i)
        const lit = (seed && stage >= 2) || (exp && stage >= 3)
        return (
          <circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={lit ? (seed ? 10 : 8) : n.s}
            fill={lit ? EMBER : IRIS}
            fillOpacity={lit ? (seed ? 1 : 0.7) : stage === 0 ? 0.4 : 0.55}
            style={{ transition: 'r 500ms ease, fill 500ms ease, fill-opacity 500ms ease' }}
          />
        )
      })}
      {stage >= 2 && stage <= 4 && (
        <>
          <circle cx={q.x} cy={q.y} r="9" fill="none" stroke={BONE} strokeWidth="2.2" />
          <circle cx={q.x} cy={q.y} r="3.5" fill={BONE} />
          <circle cx={q.x} cy={q.y} r="22" fill="none" stroke={EMBER} strokeWidth="2" className="qf-ping" />
        </>
      )}
      {seeds.slice(0, 3).map((i, k) => (
        <g key={i} style={{ ...t(500), opacity: stage >= 4 ? 1 : 0 }}>
          <circle cx={nodes[i].x - 30} cy={nodes[i].y + 2} r="15" fill={INK} stroke={EMBER} strokeWidth="1.8" />
          <text x={nodes[i].x - 30} y={nodes[i].y + 8} fontSize="18" fontWeight="600" textAnchor="middle" fill={EMBER}>
            {k + 1}
          </text>
        </g>
      ))}

      {/* Legend */}
      <g fontSize="21" fill={MUTED}>
        <circle cx="86" cy="826" r="8" fill={EMBER} />
        <text x="104" y="833">
          retrieved evidence
        </text>
        <circle cx="332" cy="826" r="8" fill={EMBER} fillOpacity="0.7" />
        <text x="350" y="833">
          graph expansion
        </text>
        <circle cx="552" cy="826" r="6" fill={IRIS} fillOpacity="0.6" />
        <text x="568" y="833">
          other papers
        </text>
      </g>

      {/* Answer panel */}
      <rect x="984" y="336" width="568" height="516" rx="16" fill="rgba(7,10,18,0.4)" stroke={stage >= 4 ? LINE_STRONG : LINE} style={t()} />
      <text x="1018" y="386" fontSize="34" fill={BONE} fontFamily={SERIF} style={{ ...t(), opacity: stage >= 4 ? 1 : 0.5 }}>
        Answer
      </text>
      <text x="1018" y="418" fontSize="21" fill={DIM}>
        grounded in retrieved evidence
      </text>

      {LINES.map((w, i) => (
        <rect
          key={i}
          x="1018"
          y={452 + i * 34}
          width={w * 500}
          height="13"
          rx="6.5"
          fill={BONE}
          fillOpacity="0.28"
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'left center',
            transform: stage >= 4 ? 'scaleX(1)' : 'scaleX(0)',
            transition: 'transform 700ms ease-out',
            transitionDelay: stage >= 4 ? `${i * 130}ms` : '0ms',
          }}
        />
      ))}

      <g style={{ ...t(500), opacity: stage >= 4 ? 1 : 0, transitionDelay: stage >= 4 ? '700ms' : '0ms' }}>
        {[1, 2, 3].map((n, k) => (
          <g key={n}>
            <rect x={1018 + k * 64} y="636" width="52" height="34" rx="17" fill="none" stroke={EMBER} strokeWidth="1.8" />
            <text x={1018 + k * 64 + 26} y="660" fontSize="20" fontWeight="600" textAnchor="middle" fill={EMBER}>
              {n}
            </text>
          </g>
        ))}
        <text x="1018" y="712" fontSize="21" fill={DIM}>
          Only retrieved papers can be cited
        </text>
        {SOURCES.map((w, i) => (
          <g key={i}>
            <circle cx="1030" cy={746 + i * 34} r="11" fill="none" stroke={EMBER} strokeWidth="1.5" />
            <text x="1030" y={752 + i * 34} fontSize="14" fontWeight="600" textAnchor="middle" fill={EMBER}>
              {i + 1}
            </text>
            <rect x="1056" y={739 + i * 34} width={w * 440} height="12" rx="6" fill={BONE} fillOpacity="0.2" />
          </g>
        ))}
      </g>
    </svg>
  )
}
