import type { Metadata } from "next";
import { Lexend, Outfit } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { MotionProvider } from "@/components/MotionProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { PromoPopup } from "@/components/PromoPopup";
import { SITE } from "@/data/site";

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://noren-home.vercel.app"),
  title: {
    default: `${SITE.brand} — Furniture Made to Be Lived With`,
    template: `%s — ${SITE.brand}`,
  },
  description: SITE.tagline,
  openGraph: {
    title: `${SITE.brand} — Furniture Made to Be Lived With`,
    description: SITE.tagline,
    type: "website",
    images: ["/images/shop-look-room.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lexend.variable} ${outfit.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('noren-js');`,
          }}
        />
      </head>
      <body className="min-h-screen bg-white text-[var(--ink)] antialiased">
        <StoreProvider>
          <MotionProvider>
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <CartDrawer />
            <PromoPopup />
          </MotionProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
