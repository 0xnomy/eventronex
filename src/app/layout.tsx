import type { Metadata, Viewport } from "next";
import { Poppins, Public_Sans, Shadows_Into_Light_Two } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { Providers } from "@/components/Providers";
import { JsonLd, organizationJsonLd } from "@/lib/seo";

const shadows = Shadows_Into_Light_Two({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-shadows",
  display: "swap",
});
const poppins = Poppins({
  weight: "800",
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});
const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  display: "swap",
});

const defaultTitle = "EventroneX | Event Management & Marketing Solutions in Lahore, Karachi & Islamabad";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: "%s | EventroneX" },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "event management Pakistan",
    "wedding planner Lahore",
    "wedding planner Karachi",
    "event planner Islamabad",
    "corporate events Pakistan",
    "brand activation",
    "event production",
    "exhibition booth design",
    "digital marketing agency",
    "corporate events and conferences",
    "corporate gifts Pakistan",
    "customized merchandise",
    "experiential marketing",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_PK",
    title: defaultTitle,
    description: site.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: defaultTitle, description: site.description },
  formatDetection: { telephone: true, email: true, address: false },
};

export const viewport: Viewport = {
  themeColor: "#FAFAF7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-PK" className={`${shadows.variable} ${poppins.variable} ${publicSans.variable}`}>
      <body className="min-h-dvh antialiased">
        <Providers>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <WhatsAppFab />
        </Providers>
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
