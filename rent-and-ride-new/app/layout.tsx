import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { asset } from "@/lib/asset";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppDock from "@/components/WhatsAppDock";
import Preloader from "@/components/Preloader";
import RouteProgress from "@/components/RouteProgress";
import ScrollEffects from "@/components/ScrollEffects";
import HideOn from "@/components/HideOn";

// Fonts are self-hosted (Latin subset from Google Fonts) so the build never
// has to reach Google: next/font/google crashed CI when a fetch came back odd.
const poppins = localFont({
  src: [
    { path: "./fonts/poppins-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
  fallback: ["system-ui", "Arial", "sans-serif"],
});

const playfair = localFont({
  src: [
    { path: "./fonts/playfair-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/playfair-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-playfair",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const caveat = localFont({
  src: [
    { path: "./fonts/caveat-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/caveat-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-caveat",
  display: "swap",
  fallback: ["cursive"],
});

// Rounded script for the home hero slogan.
const pacifico = localFont({
  src: [{ path: "./fonts/pacifico-400.woff2", weight: "400", style: "normal" }],
  variable: "--font-pacifico",
  display: "swap",
  fallback: ["cursive"],
});

export const metadata: Metadata = {
  title: "Rent & Ride Weligama — Scooter & Bike Rental",
  description:
    "Scooter, bike and tuk-tuk rental in Weligama. Free helmets, driving permit help and 24/7 WhatsApp support.",
  icons: { icon: asset("/logo.png"), apple: asset("/logo.png") },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Lets the page run under the iPhone home indicator; the sticky WhatsApp
  // bar pads itself with env(safe-area-inset-bottom) to stay clear of it.
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the inline script below adds data attributes
    // to <html> before React hydrates.
    <html
      lang="en"
      className={`${poppins.variable} ${playfair.variable} ${caveat.variable} ${pacifico.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Every photo comes from Unsplash: open that connection (DNS, TLS)
            while the HTML is still parsing, ahead of the hero image. */}
        <link rel="preconnect" href="https://images.unsplash.com" />
        {/* Enables the motion CSS only when scripts run; the timeout matches
            the splash (~0.8s) in case the preloader component is slow to
            hydrate. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.dataset.js='';setTimeout(function(){document.documentElement.dataset.ready=''},850)",
          }}
        />
      </head>
      <body>
        <Preloader />
        <RouteProgress />
        <ScrollEffects />
        <Header />
        <main className="min-h-[60vh]">{children}</main>
        {/* The booking flow is a focused, app-like screen with its own bottom bar. */}
        <HideOn paths={["/book"]}>
          <Footer />
        </HideOn>
        <WhatsAppDock />
      </body>
    </html>
  );
}
