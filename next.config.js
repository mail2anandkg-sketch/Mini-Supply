/** @type {import('next').NextConfig} */
const nextConfig = {
  // Remove deprecated appDir option
  output: 'standalone',
  images: {
    domains: ['images.unsplash.com'],
    unoptimized: true
  },
  // Enable static exports for deployment
  trailingSlash: true,
  // Optimize for production
  compress: true,
  poweredByHeader: false,
  generateEtags: false
}

module.exports = nextConfig 