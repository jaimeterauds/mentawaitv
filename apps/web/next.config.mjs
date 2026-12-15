/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "pub-842255768d8546349a39c8f879823acf.r2.dev" }]
  },
  async redirects() {
    return [{ source: "/admin", destination: "/admin/index.html", permanent: false }];
  }
};

export default nextConfig;
