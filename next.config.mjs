/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,

  // ✅ IMPORTANT FOR OUT FOLDER
  output: "export",

  // ✅ REQUIRED if you use next/image
  images: {
    unoptimized: true,
  },
};

export default nextConfig;