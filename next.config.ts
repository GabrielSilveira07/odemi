import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // www → domínio principal (evita conteúdo duplicado no Google)
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.odemi.com.br" }],
        destination: "https://odemi.com.br/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
