import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header/Header";
import { WhatsAppBubble } from "@/components/WhatsAppBubble";
import { Footer } from "@/components/Footer/Footer";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});


export const metadata: Metadata = {
  metadataBase: new URL("https://fernandev.vercel.app/"),

  title: "Fernandev | Fernando B Sebastião",
  description:
    "Portfólio de Fernando B Sebastião (Fernandev), desenvolvedor de software. Conheça os meus projetos, competências e percurso no desenvolvimento web.",

  applicationName: "Fernandev",

  authors: [
    {
      name: "Fernando B Sebastião",
    },
  ],

  creator: "Fernando B Sebastião",
  publisher: "Fernandev",

  openGraph: {
    title: "Fernandev | Fernando B Sebastião  ",
    description:
      "Conheça o percurso, as competências e os projetos de Fernando B Sebastião, desenvolvedor de software.",
    siteName: "Fernandev",
    locale: "pt_AO",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Fernandev | Fernando B Sebastião  ",
    description:
      "Portfólio de Fernando B Sebastião — desenvolvedor de software.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-body bg-primary text-text-primary scroll-smooth motion-reduce:scroll-auto`}>
        <Header />
        {children}
        <WhatsAppBubble />
        <Footer />


      </body>
    </html>
  );
}