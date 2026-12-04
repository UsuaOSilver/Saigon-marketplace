/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Values listed under `env` are inlined into the browser bundle, so only
  // public settings belong here. Never add PRIVATE_KEY, API secrets or
  // Infura project secrets: they would be readable by anyone visiting the site.
  // Wallet keys stay in .env and are read only by hardhat.config.js.
}

module.exports = nextConfig
