import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, JetBrains_Mono, Michroma } from "next/font/google";
import { meta } from "@/content/site";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Toast from "@/components/layout/Toast";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Cursor from "@/components/layout/Cursor";
import Loader from "@/components/layout/Loader";
import CommandPalette from "@/components/command/CommandPalette";import "@/styles/globals.scss";

const michroma = Michroma({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-michroma",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: meta.title,
  description: meta.description,
  openGraph: {
    title: meta.title,
    description: meta.description,
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
  colorScheme: "dark",
  viewportFit: "cover",
};

// Runs before paint: marks JS as available (reveal styles only apply then), restores `bw`,
// and decides whether the first-visit intro runs (`intro-run` stays, to delay the hero sweep).
const bootScript = `(function(){var r=document.documentElement;r.classList.add('js');try{if(localStorage.getItem('signal')==='off')r.dataset.signal='off';if(!localStorage.getItem('intro-seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)r.classList.add('intro','intro-run')}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${michroma.variable} ${hanken.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Toast />
        <CommandPalette />
        <SmoothScroll />
        <Cursor />
        <Loader />
      </body>
    </html>
  );
}
