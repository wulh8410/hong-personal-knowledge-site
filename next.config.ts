import type { NextConfig } from "next"
import whitepaperRedirects from "./content/whitepapers/legacy-redirects.json"

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return whitepaperRedirects
  }
}

export default nextConfig
