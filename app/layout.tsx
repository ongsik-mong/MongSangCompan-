import type { Metadata } from "next";
import "./globals.css";
import ConcertFloatingWidget from "@/components/ConcertFloatingWidget";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mongsangcompany.com";

export const metadata: Metadata = {
  title: "몽상컴퍼니 | MCN Agency",
  description: "꿈을 잇고 희망을 연결하자! 버츄얼 크리에이터 MCN 몽상 컴퍼니입니다.",
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "몽상컴퍼니 | MCN Agency",
    description: "꿈을 잇고 희망을 연결하자! 버츄얼 크리에이터 MCN 몽상 컴퍼니입니다.",
    url: siteUrl,
    siteName: "몽상컴퍼니",
    images: [{ url: `${siteUrl}/logo.png`, width: 512, height: 512, alt: "몽상컴퍼니" }],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "몽상컴퍼니 | MCN Agency",
    description: "꿈을 잇고 희망을 연결하자! 버츄얼 크리에이터 MCN 몽상 컴퍼니입니다.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "몽상컴퍼니",
  alternateName: "MongSang Company",
  description: "꿈을 잇고 희망을 연결하자! 버츄얼 크리에이터 MCN 몽상 컴퍼니입니다.",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <ConcertFloatingWidget />
      </body>
    </html>
  );
}
