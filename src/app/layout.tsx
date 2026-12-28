import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
// 字型由 @fontsource 套件自行提供；不用 next/font/google，因為 Google 有時回傳
// Next.js 無法解析的網址，會讓 Vercel 建置失敗。對應的 CSS 變數在 globals.css。
import "@fontsource/noto-serif-tc/500.css";
import "@fontsource/noto-serif-tc/700.css";
import "@fontsource/noto-serif-tc/900.css";
import "@fontsource/noto-sans-tc/400.css";
import "@fontsource/noto-sans-tc/500.css";
import "@fontsource/noto-sans-tc/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/700.css";
import "@fontsource/fraunces/500.css";
import "@fontsource/fraunces/500-italic.css";
import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/600-italic.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/lib/site";

const TITLE = "構築所 Deck Foundry｜PTCG實體牌組構築專門店";
const DESCRIPTION =
  "構築所（Deck Foundry）專門販售日本上位環境PTCG實體牌組及牌料，同時提供牌組構築、周邊與客製化訂製服務，價格實惠、當日出貨。";

const FB_URL = "https://www.facebook.com/profile.php?id=61584390375051&locale=zh_TW";
const LINE_URL = "https://line.me/R/ti/p/@881idjjb";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "構築所",
  alternateName: "Deck Foundry",
  url: SITE_URL,
  logo: `${SITE_URL}/cover.png`,
  description: DESCRIPTION,
  sameAs: [FB_URL, LINE_URL],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "構築所 Deck Foundry",
  url: SITE_URL,
  inLanguage: "zh-Hant",
};

const KEYWORDS = [
  "構築所",
  "Deck Foundry",
  "PTCG",
  "PTCG實體牌組",
  "寶可夢集換式卡牌",
  "寶可夢卡牌",
  "神奇寶貝卡牌",
  "牌組構築",
  "牌組購買",
  "實體卡牌店",
  "日本上位環境",
  "上位環境牌組",
  "客製化牌組",
  "牌料收購",
  "卡牌買賣",
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s｜構築所 Deck Foundry",
  },
  description: DESCRIPTION,
  keywords: KEYWORDS,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "構築所 Deck Foundry",
    locale: "zh_TW",
    type: "website",
    images: [{ url: "/cover.png", width: 1600, height: 900 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/cover.png"],
  },
  verification: {
    google: [
      "Ca3G3S_CWNw2tabGURVpIdV-gvGtzZppNDidGmR-Kso",
      "UsA-YuuZuR7yF0cXQMZ-4fV4vVkbm1v_oIFGJsO8Y-A",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body
        className="min-h-screen bg-[#F2ECE0] font-sans text-[#3C382F] antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Header />
        <main className="min-h-[60vh]">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
