/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['lh3.googleusercontent.com'],
  },
  // Fix untuk NextAuth cookie issue di development
  experimental: {
    serverComponentsExternalPackages: ['next-auth'],
  },
}
module.exports = nextConfig