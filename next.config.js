/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Fully static export: the app is 100% client-side (localStorage, no server
  // or API routes), so it compiles to plain HTML/CSS/JS in `out/`. This makes
  // the build deployable anywhere with no server — Vercel, Netlify, Cloudflare
  // Pages, GitHub Pages, or any static host.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

module.exports = nextConfig;
