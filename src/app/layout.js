import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HighlightCursor } from "@/components/fx/highlight-cursor";
import { FluidCursor } from "@/components/fx/fluid-cursor";
import { ScrollHoverFX } from "@/components/fx/scroll-hover";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter"
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata = {
  title: "THE CROSS — Pinturas e Acabamentos | Marília/SP",
  description:
    "Pintura residencial e comercial em Marília e região. Preparo, acabamento fino e entrega registrada. Peça seu orçamento pelo WhatsApp.",
  icons: {
    icon: [
      { url: "/images/the-cross/logo/favicon-cruz-fundo-branco-arredondado.ico", sizes: "any" },
      { url: "/images/the-cross/logo/favicon-cruz-fundo-branco-arredondado-192.png", sizes: "192x192", type: "image/png" },
      { url: "/images/the-cross/logo/favicon-cruz-fundo-branco-arredondado-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/images/the-cross/logo/favicon-cruz-fundo-branco-arredondado-180.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${poppins.variable}`}>

        <Header />

        {children}

        <Footer />

        <HighlightCursor />
        <FluidCursor />
        <ScrollHoverFX />
      </body>
    </html>
  );
}
