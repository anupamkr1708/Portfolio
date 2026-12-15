import { ImageResponse } from 'next/og'

export const alt = 'Anupam Kumar, AI Engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: 72,
          background: 'linear-gradient(135deg, #070a12 0%, #101733 100%)',
          color: '#e9ecf4',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div style={{ display: 'flex', gap: 14, marginBottom: 36 }}>
          {['#9aaaff', '#9aaaff', '#ffb067', '#9aaaff'].map((c, i) => (
            <div key={i} style={{ width: 18, height: 18, borderRadius: 18, background: c }} />
          ))}
        </div>
        <div style={{ fontSize: 68, lineHeight: 1.08, maxWidth: 940 }}>
          How do you make machines retrieve, reason, and act reliably?
        </div>
        <div style={{ marginTop: 36, fontSize: 30, color: '#a3acc2', fontFamily: 'sans-serif' }}>
          Anupam Kumar · AI Engineer · Founder, Nupryx AI
        </div>
      </div>
    ),
    size,
  )
}
