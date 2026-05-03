/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // For static hosting without API routes, set: output: 'export'
  // API routes (waitlist) require Node.js or a serverless platform (Vercel, Netlify Functions)
}

module.exports = nextConfig
