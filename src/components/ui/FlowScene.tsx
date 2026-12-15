import { flows, type FlowId } from '@/content/flows'

/**
 * Pure, hook-free cover art for a project card. `stage` 0 idle, 1-4 the running stage. Each project has its own
 * drawing; the only text is the current stage name. Ember marks what the pipeline selected, matching the 3D
 * background and the AetherCV view.
 */
const INK = '#070a12'
const BONE = '#e9ecf4'
const DIM = '#7b84a0'
const IRIS = '#9aaaff'
const EMBER = '#ffb067'
const LINE = 'rgba(166,184,255,0.18)'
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
/** Round generated coordinates so server and browser Math.* results serialise identically (avoids hydration warnings). */
const rd = (n: number) => Math.round(n * 100) / 100
const tr = (props = 'opacity, transform, fill, stroke, width', ms = 700, delay = 0) => ({ transition: `${props.split(',').map((p) => `${p.trim()} ${ms}ms ease ${delay}ms`).join(', ')}` })

// ---- LeadBoost: scattered candidates are verified, qualified, then move into the Mailer queue ------------------
const LB = (() => {
  const r = rng(5)
  const pts = Array.from({ length: 28 }, (_, i) => ({ x: rd(34 + r() * 262), y: rd(74 + r() * 250), ok: i % 3 !== 2, win: i % 3 === 0 }))
  let k = 0
  return pts.map((p) => ({ ...p, row: p.win && k < 4 ? k++ : -1 }))
})()

function LeadBoost({ stage }: { stage: number }) {
  return (
    <>
      <path d="M312 96 L356 190 L356 210 L312 304" fill="none" stroke={LINE} strokeWidth="1.5" />
      <rect x="392" y="74" width="232" height="250" rx="14" fill="rgba(7,10,18,0.5)" stroke={stage >= 4 ? EMBER : LINE} style={tr('stroke')} />
      <path d="M416 100 h22 l-4 -4 m4 4 l-4 4" stroke={DIM} strokeWidth="0" fill="none" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} style={{ ...tr('opacity', 600, stage >= 4 ? 500 + i * 120 : 0), opacity: stage >= 4 ? 1 : 0.25 }}>
          <rect x="446" y={104 + i * 52} width={i % 2 ? 120 : 148} height="9" rx="4.5" fill={BONE} fillOpacity="0.28" />
          <rect x="446" y={122 + i * 52} width="84" height="7" rx="3.5" fill={BONE} fillOpacity="0.14" />
          <path d={`M592 ${116 + i * 52} l7 7 l13 -14`} fill="none" stroke={EMBER} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ ...tr('opacity', 400, stage >= 4 ? 900 + i * 120 : 0), opacity: stage >= 4 ? 1 : 0 }} />
        </g>
      ))}
      {LB.map((p, i) => {
        const to = stage >= 4 && p.row >= 0
        const lit = stage >= 3 && p.win
        const op = stage === 0 ? 0.12 : stage === 1 ? 0.55 : stage === 2 ? (p.ok ? 0.9 : 0.1) : p.win ? 1 : stage >= 4 ? 0.06 : p.ok ? 0.3 : 0.08
        return (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={lit ? 8 : 6}
            fill={lit ? EMBER : IRIS}
            style={{ ...tr('opacity, fill, r', 700, i * 12), opacity: p.win && p.row < 0 && stage >= 4 ? 0 : op, transform: to ? `translate(${424 - p.x}px, ${112 + p.row * 52 - p.y}px)` : 'none', transition: `opacity 700ms ease, fill 700ms ease, r 500ms ease, transform 1000ms cubic-bezier(.5,0,.2,1) ${p.row * 90}ms` }}
          />
        )
      })}
    </>
  )
}

// ---- Ayurgenix: a question lands in a field of documents; the nearest passages become a cited answer ----------
const AY = (() => {
  const r = rng(13)
  const q = { x: 190, y: 200 }
  const pts = Array.from({ length: 40 }, () => {
    const a = r() * Math.PI * 2
    const d = 24 + Math.sqrt(r()) * 140
    return { x: rd(q.x + Math.cos(a) * d * 1.1), y: rd(q.y + Math.sin(a) * d * 0.95), d }
  }).map((p) => ({ ...p, d: rd(Math.hypot(p.x - q.x, p.y - q.y)) }))
  const rank = [...pts].sort((a, b) => a.d - b.d)
  return { q, pts, near: new Set(rank.slice(0, 9)), top: rank.slice(0, 3) }
})()

function Ayurgenix({ stage }: { stage: number }) {
  const { q, pts, near, top } = AY
  return (
    <>
      <circle cx={q.x} cy={q.y} r="150" fill="none" stroke={LINE} strokeDasharray="3 7" />
      <circle cx={q.x} cy={q.y} r={stage >= 2 ? 96 : 14} fill="none" stroke={EMBER} strokeOpacity={stage >= 1 && stage <= 3 ? 0.55 : 0} strokeWidth="1.6" style={tr('r, stroke-opacity', 900)} />
      {pts.map((p, i) => {
        const n = near.has(p)
        const t3 = top.includes(p)
        const lit = (stage >= 2 && n && stage < 3) || (stage >= 3 && t3)
        return <circle key={i} cx={p.x} cy={p.y} r={lit ? 7 : 4.5} fill={lit ? EMBER : IRIS} style={{ ...tr('fill, r, opacity', 600, i * 8), opacity: stage === 0 ? 0.25 : stage >= 3 && !t3 ? 0.18 : 0.6 }} />
      })}
      {top.map((p, i) => (
        <line key={i} x1={p.x} y1={p.y} x2="408" y2={130 + i * 70} stroke={EMBER} strokeWidth="1.8" style={{ ...tr('opacity', 600, i * 150), opacity: stage >= 3 ? 0.75 : 0 }} />
      ))}
      {stage >= 1 && <circle cx={q.x} cy={q.y} r="7" fill={BONE} />}
      <rect x="408" y="74" width="216" height="250" rx="14" fill="rgba(7,10,18,0.5)" stroke={stage >= 4 ? EMBER : LINE} style={tr('stroke')} />
      {[0.9, 1, 0.78, 0.92, 0.55].map((w, i) => (
        <rect key={i} x="432" y={100 + i * 26} width={w * 168} height="11" rx="5.5" fill={BONE} fillOpacity="0.3" style={{ transformBox: 'fill-box', transformOrigin: 'left center', transform: stage >= 4 ? 'scaleX(1)' : 'scaleX(0)', transition: `transform 700ms ease-out ${stage >= 4 ? i * 110 : 0}ms` }} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i} style={{ ...tr('opacity', 500, stage >= 4 ? 600 : 0), opacity: stage >= 4 ? 1 : 0 }}>
          <circle cx={444 + i * 40} cy="258" r="14" fill="none" stroke={EMBER} strokeWidth="1.8" />
          <text x={444 + i * 40} y="264" fontSize="16" fontWeight="600" textAnchor="middle" fill={EMBER}>
            {i + 1}
          </text>
        </g>
      ))}
      <rect x="432" y="292" width="168" height="8" rx="4" fill={BONE} fillOpacity="0.14" />
      <rect x="432" y="292" width="168" height="8" rx="4" fill={EMBER} style={{ transformBox: 'fill-box', transformOrigin: 'left center', transform: stage >= 4 ? 'scaleX(0.86)' : 'scaleX(0)', transition: 'transform 900ms ease-out 700ms' }} />
      <rect x="548" y="286" width="2.5" height="20" rx="1" fill={BONE} fillOpacity="0.7" />
    </>
  )
}

// ---- ReleasePilot: the journey runs, screen and record disagree, a person approves, the two then match -------------
function ReleasePilot({ stage }: { stage: number }) {
  const bad = stage >= 2 && stage < 4
  return (
    <>
      <rect x="16" y="64" width="316" height="262" rx="14" fill="rgba(7,10,18,0.5)" stroke={LINE} />
      <path d="M16 98 H332" stroke={LINE} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={36 + i * 16} cy="81" r="4" fill={DIM} fillOpacity="0.6" />
      ))}
      {[0, 1, 2].map((i) => (
        <rect key={i} x="44" y={122 + i * 44} width={i === 1 ? 180 : 226} height="20" rx="8" fill={BONE} fillOpacity={stage >= 1 && i * 1 < stage ? 0.28 : 0.1} style={tr('fill-opacity')} />
      ))}
      <rect x="44" y="262" width="110" height="32" rx="16" fill={stage >= 1 ? IRIS : 'none'} fillOpacity="0.9" stroke={IRIS} style={tr('fill')} />
      <path d="M0 0 l0 18 l5 -5 l4 9 l4 -2 l-4 -9 l7 0 z" fill={BONE} style={{ ...tr('transform', 900), transform: stage >= 1 ? 'translate(126px, 276px)' : 'translate(250px, 150px)', opacity: stage === 0 ? 0 : 1 }} />

      <rect x="356" y="64" width="268" height="262" rx="14" fill="rgba(7,10,18,0.5)" stroke={stage >= 4 ? EMBER : LINE} style={tr('stroke')} />
      {[0, 1].map((i) => (
        <g key={i}>
          <rect x="384" y={104 + i * 52} width="212" height="14" rx="7" fill={BONE} fillOpacity="0.1" />
          <rect x="384" y={104 + i * 52} width={i === 0 && bad ? 70 : 212} height="14" rx="7" fill={i === 0 && bad ? EMBER : IRIS} fillOpacity={stage === 0 ? 0.15 : 0.7} style={tr('width, fill, fill-opacity', 800)} />
        </g>
      ))}
      <path d="M596 106 l0 0" />
      <g style={{ ...tr('opacity'), opacity: bad ? 1 : 0 }}>
        <path d="M498 154 l12 -22 l12 22 z M510 142 v6" fill="none" stroke={EMBER} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
      </g>
      <g style={{ ...tr('opacity, transform'), opacity: stage >= 3 ? 1 : 0.2 }}>
        <rect x="384" y="236" width="104" height="44" rx="22" fill={stage >= 4 ? EMBER : 'none'} stroke={EMBER} strokeWidth="2" style={tr('fill')} />
        <circle cx={stage >= 4 ? 466 : 406} cy="258" r="14" fill={stage >= 4 ? INK : EMBER} style={tr('cx, fill', 600)} />
        {stage === 3 && <circle cx="436" cy="258" r="30" fill="none" stroke={EMBER} className="qf-ping" />}
      </g>
      <g style={{ ...tr('opacity'), opacity: stage >= 4 ? 1 : 0 }}>
        <circle cx="562" cy="258" r="20" fill="none" stroke={EMBER} strokeWidth="2.4" />
        <path d="M552 258 l8 8 l14 -16" fill="none" stroke={EMBER} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  )
}

// ---- SentinelAI IDS: traffic becomes flows, one flow is flagged, its explanation is drawn ----------------------------
const SG = (() => {
  const r = rng(29)
  return Array.from({ length: 60 }, (_, i) => [20 + (i * 600) / 59, 130 + (r() - 0.5) * 34 + Math.sin(i / 4) * 14 - (i > 38 && i < 44 ? (i === 41 ? 70 : 34) : 0)] as const).map(([x, y]) => [rd(x), rd(y)] as const)
})()
const LIME = [0.92, 0.66, 0.44, 0.28]

function Sentinel({ stage }: { stage: number }) {
  const flag = SG[41]
  return (
    <>
      {[90, 130, 170].map((y) => (
        <line key={y} x1="20" x2="620" y1={y} y2={y} stroke={LINE} strokeWidth="1" />
      ))}
      <rect x={flag[0] - 20} y="62" width="40" height="130" rx="8" fill={EMBER} style={{ ...tr('opacity'), opacity: stage >= 3 ? 0.12 : 0 }} />
      <polyline points={SG.map((p) => p.join(',')).join(' ')} fill="none" stroke={IRIS} strokeWidth="2.2" strokeLinejoin="round" style={{ ...tr('opacity'), opacity: stage === 0 ? 0.25 : 0.9 }} />
      <circle cx={flag[0]} cy={flag[1]} r="7" fill={EMBER} style={{ ...tr('opacity'), opacity: stage >= 3 ? 1 : 0 }} />
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} x={20 + i * 43.4} y="214" width="36" height="22" rx="7" fill={stage >= 3 && i === 9 ? EMBER : IRIS} fillOpacity={stage < 2 ? 0 : stage >= 3 && i === 9 ? 1 : 0.4} style={{ ...tr('fill, fill-opacity', 600, i * 40), transform: stage >= 2 ? 'none' : 'translateY(10px)' }} />
      ))}
      <path d="M399 242 V262" stroke={EMBER} strokeWidth="1.6" style={{ ...tr('opacity'), opacity: stage >= 4 ? 0.8 : 0 }} />
      <rect x="20" y="262" width="600" height="68" rx="12" fill="rgba(7,10,18,0.5)" stroke={stage >= 4 ? EMBER : LINE} style={tr('stroke')} />
      {LIME.map((w, i) => (
        <rect key={i} x="40" y={274 + i * 13} width={w * 540} height="8" rx="4" fill={i === 0 ? EMBER : IRIS} fillOpacity={i === 0 ? 0.95 : 0.5} style={{ transformBox: 'fill-box', transformOrigin: 'left center', transform: stage >= 4 ? 'scaleX(1)' : 'scaleX(0)', transition: `transform 700ms ease-out ${stage >= 4 ? i * 130 : 0}ms` }} />
      ))}
    </>
  )
}

const SCENES = { leadboost: LeadBoost, ayurgenix: Ayurgenix, releasepilot: ReleasePilot, sentinel: Sentinel }

export function FlowScene({ id, stage }: { id: FlowId; stage: number }) {
  const f = flows[id]
  const Scene = SCENES[id]
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label={f.aria} className="block h-full w-full" fontFamily={SANS}>
      <title>{f.aria}</title>
      <text x="18" y="40" fontSize="26" fill={BONE} fontFamily={SERIF} style={{ transition: 'opacity 400ms ease' }}>
        {stage > 0 ? f.stages[stage - 1] : f.stages[0]}
      </text>
      <Scene stage={stage} />
      {f.stages.map((s, i) => (
        <rect key={s} x={18 + i * 156} y="362" width="142" height="4" rx="2" fill={i + 1 === stage ? EMBER : IRIS} fillOpacity={i + 1 === stage ? 1 : i + 1 < stage ? 0.55 : 0.16} style={{ transition: 'fill 500ms ease, fill-opacity 500ms ease' }} />
      ))}
    </svg>
  )
}
