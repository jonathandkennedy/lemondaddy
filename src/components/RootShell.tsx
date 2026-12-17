import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wght.css";
import "@fontsource-variable/instrument-sans/wght.css";
import "@/app/globals.css";
import { AttributionInit, GtmNoScript, TrackingHead } from "@/components/Tracking";


export const rootMetadata: Metadata = {
  metadataBase: new URL("https://go.lemondaddy.com"),
  title: "California Lemon Law Attorneys | Free Case Review | Lemon Daddy",
  description: "See if your car qualifies under California lemon law. Free case review, no fee unless you recover.",
  robots: { index: false, follow: false },
  icons: { icon: "https://lemondaddy.com/favicon.ico" },
};

export const rootViewport: Viewport = { themeColor: "#1a0828", width: "device-width", initialScale: 1 };

export function RootShell({ children, lang }: { children: React.ReactNode; lang: "en" | "es" }) {
  return (
    <html lang={lang}>
      <head>
        <link rel="preconnect" href="https://lemondaddy.com" />
        <TrackingHead />
      </head>
      <body className="antialiased">
        <GtmNoScript />
        <AttributionInit />
        {children}
      </body>
    </html>
  );
}
