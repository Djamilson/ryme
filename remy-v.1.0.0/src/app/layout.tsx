import type { Metadata } from "next";
import '../styles/globals.css'
import { Toaster } from "@/components/ui/sonner";
import { SessionProvider } from "@/components/providers/session-provider";
import { IBM_Plex_Serif, Inter } from 'next/font/google'


const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const ibmPlexSerif = IBM_Plex_Serif({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-ibm-plex-serif',
})

export const metadata: Metadata = {
  title: {
    template: '%s | Home | ReMy | Marketplace Social Sustentável',
    absolute: 'ReMy',
  },
   description: "Compre, venda e troque produtos usados. Economia circular e sustentabilidade.",

  icons: {
    icon: '/images/logo.png',
  },
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
    <body
        className={`${inter.variable} ${ibmPlexSerif.variable} tracking-normal antialiased`}
      > <SessionProvider>
          {children}
          <Toaster />
        </SessionProvider>
      </body>
    </html>
  );
}


