/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Animated page changes between the home page, /projects and project pages (React <ViewTransition>).
    viewTransition: true,
  },
};

export default nextConfig;
