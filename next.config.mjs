/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Smaller Node images and faster cold starts when self-hosting (Docker, VPS, K8s).
  output: "standalone",
};

export default nextConfig;
