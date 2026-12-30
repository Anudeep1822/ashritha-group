import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Providers } from "@/components/Providers";

// Fonts are served from this site (no call to Google Fonts): DM Serif Display for headings, Figtree for text.
import "@fontsource/dm-serif-display/400.css";
import "@fontsource-variable/figtree";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ashritha Group | Supermarket & Chit Funds",
  description:
    "Ashritha Group runs Ashritha Supermarket and Ashritha Chit Funds. Open either business from one split screen.",
};

export const viewport: Viewport = {
  themeColor: "#0c3b26",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // data-scroll-behavior keeps page switches instant while in-page links scroll smoothly.
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
