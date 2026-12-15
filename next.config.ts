import type { NextConfig } from 'next'
import { resolve } from 'node:path'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Pin the workspace root so stray lockfiles in parent folders (for example ~/package-lock.json) are ignored.
  outputFileTracingRoot: resolve(process.cwd()),
  images: { formats: ['image/avif', 'image/webp'] },
}

export default nextConfig
