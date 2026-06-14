/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    // sql.js ships a Node code path that references fs/path/crypto; in the
    // browser bundle those should resolve to nothing (we load the WASM via
    // locateFile from /public instead).
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false,
      crypto: false,
    };
    return config;
  },
};
module.exports = nextConfig;
