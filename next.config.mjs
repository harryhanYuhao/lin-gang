/** @type {import('next').NextConfig} */
const nextConfig = {
  // Frontend-only static export — deployable to any static host (Vercel,
  // Netlify, Nginx/CDN). When a backend is added later, drop this line to
  // re-enable the Node server / API routes.
  output: "export",
  images: {
    // Static export cannot use the Next image optimizer; serve originals.
    unoptimized: true,
  },
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
