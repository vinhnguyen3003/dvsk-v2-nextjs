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
    loader: "default",
    loaderFile: "./src/utils/loaderImage.ts",
  },
};
export default nextConfig;
