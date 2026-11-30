/** @type {import('next').NextConfig} */
const nextConfig = {
  // lets a verification build run without clobbering the dev server's .next
  distDir: process.env.NEXT_DIST_DIR || '.next',
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
