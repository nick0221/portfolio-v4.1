import type { Metadata } from "next";
import { Geist, Geist_Mono, PT_Serif } from "next/font/google";
import "./globals.css";
import { aboutMe } from "@/data/aboutme";
import { customMetadata } from "@/data/title-description";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { portfolioData } from "@/data/portfolio";
import { SITE_URL } from "@/lib/constants";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ptSerif = PT_Serif({
  variable: "--font-pt-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const title = customMetadata.title || aboutMe.name;
const description = customMetadata.description || aboutMe.description;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  icons: {
    icon: "/favicon/favicon.ico",
    shortcut: "/favicon/favicon.ico",
    apple: "/favicon/apple-touch-icon.png",
    other: {
      rel: "android-chrome-192x192",
      url: "/favicon/android-chrome-192x192.png",
    },
  },
  verification: {
    google: "H-hU2TROsFDkDkK5qhrkbO4aF1t83MfNHIEtOXqEy_k",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "NickDevs Web Portfolio",
    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: "NickDevs Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: aboutMe.name,
      description: aboutMe.description,
      email: `mailto:${aboutMe.email}`,
      image: `${SITE_URL}${aboutMe.imageUrl}`,
      url: SITE_URL,
      jobTitle: aboutMe.title,
      sameAs: [
        aboutMe.githubUsername && `https://github.com/${aboutMe.githubUsername}`,
        aboutMe.linkedinUsername && `https://www.linkedin.com/in/${aboutMe.linkedinUsername}`,
      ].filter(Boolean),
      knowsAbout: Array.from(new Set(portfolioData.flatMap((p) => p.technologies ?? []))),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "NickDevs Portfolio",
      url: SITE_URL,
      description,
      author: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply saved/system theme before paint to avoid a flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{const t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme:dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${ptSerif.variable} antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
        <SmoothScroll />
        <Analytics />
      </body>
    </html>
  );
}
