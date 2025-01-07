/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["static.daivietsuky.com", "localhost"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.daivietsuky.com",
        port: "",
        pathname: "/**",
      },
    ],
    unoptimized: true,
  },
};
export default nextConfig;
