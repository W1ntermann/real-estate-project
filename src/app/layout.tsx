import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Providers } from "./providers";
import { SiteNav } from "@/components/SiteNav";
import "@/styles.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NOIR — Преміальна нерухомість",
  description:
    "Кінематографічна агенція нерухомості. Підбір ексклюзивних об'єктів — пентхауси, вілли, лофти.",
  openGraph: {
    title: "NOIR — Преміальна нерухомість",
    description:
      "Кінематографічна агенція нерухомості. Ексклюзивні об'єкти, особистий підхід.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <Providers>
          <SiteNav />
          {children}
        </Providers>
      </body>
    </html>
  );
}