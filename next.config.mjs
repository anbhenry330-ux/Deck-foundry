/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "myship.7-11.com.tw",
        pathname: "/i/cgdm/**",
      },
      {
        protocol: "https",
        hostname: "limitlesstcg.nyc3.cdn.digitaloceanspaces.com",
        pathname: "/tpci/**",
      },
      {
        protocol: "https",
        hostname: "asia.pokemon-card.com",
        pathname: "/tw/card-img/**",
      },
    ],
  },
  // 對外網址維持 ?deck=（SEO 已收錄），內部對應到預先產生的靜態頁，讓連結可以完整預載
  async rewrites() {
    const deck = { type: "query", key: "deck", value: "(?<deck>[a-z0-9-]+)" };
    const page = { type: "query", key: "page", value: "(?<page>[0-9]+)" };
    return {
      beforeFiles: [
        {
          source: "/tournament-results",
          has: [deck, page],
          destination: "/tournament-results/:deck/:page",
        },
        {
          source: "/tournament-results",
          has: [deck],
          destination: "/tournament-results/:deck/1",
        },
        { source: "/deck-guides", has: [deck], destination: "/deck-guides/:deck" },
      ],
    };
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "deck-foundry.vercel.app" }],
        destination: "https://deckfoundry-ptcg.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.deckfoundry-ptcg.com" }],
        destination: "https://deckfoundry-ptcg.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
