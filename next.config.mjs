/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Images uploaded in Connect Admin.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "yranutsmetnljrxqfwoo.supabase.co",
        pathname: "/storage/v1/object/public/content-images/**",
      },
    ],
  },
  async redirects() {
    return [
      // Sekgabe's logo and website were merged into one client project.
      {
        source: "/portfolio/sekgabe-turnkey-website",
        destination: "/portfolio/sekgabe-turnkey",
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
