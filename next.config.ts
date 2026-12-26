import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/files/FullStack_Engineer_Marnin_Audu.pdf",
        destination: "/files/Marnin_Audu_Resume.pdf",
        permanent: true,
      },
      {
        source: "/files/Marnin-Audu-Software-Developer.pdf",
        destination: "/files/Marnin_Audu_Resume.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
