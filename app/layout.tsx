import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import { Toaster } from "@/components/ui/sonner"
import NextTopLoader from "nextjs-toploader";
import "./globals.css";
import Header from "@/components/shared/nav/header";
import Footer from "@/components/shared/nav/footer";
import ScrollReveal from "@/components/shared/scrollReveal";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "@/lib/theme-context";
import { getHeaderData, getFooterData, getCommonData } from "@/lib/api";
import { auth } from "@/auth"
import { Analytics } from "@vercel/analytics/next"

// Variable font: weight 400-700 plus a width axis (75-100) used for headlines.
const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  axes: ["wdth"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const commonData = await getCommonData();
  const logoUrl = commonData?.logo?.url;

  return {
    title: "Market Makers",
    description: "Live, instructor-led stock market classes for absolute beginners, with Shariah-compliant investing taught alongside.",
    icons: logoUrl ? { icon: new URL(logoUrl, process.env.PAYLOAD_BASE_URL).href } : undefined,
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [commonData, headerData, footerData] = await Promise.all([
    getCommonData(),
    getHeaderData(),
    getFooterData(),
  ]);

  const session = await auth()

  return (
    <html lang="en" className={instrument.variable}>
      <body className="antialiased">
        <NextTopLoader color="#0068D2" showSpinner={false} />
        <SessionProvider session={session} >
          {/* <ThemeProvider > */}
          <Header
            commonProps={commonData}
            headerProps={headerData}
          />
          {children}
          <Footer
            commonProps={commonData}
            footerProps={footerData}
          />
          {/* </ThemeProvider> */}
        </SessionProvider>
        <Toaster />
        <ScrollReveal />
        <Analytics />
      </body>
    </html>
  );
}
