import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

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
      { url: "/images/the-cross/logo/favicon-somente-cruz.ico", sizes: "any" },
      { url: "/images/the-cross/logo/logo-somente-cruz-transparente-320.png", sizes: "32x32", type: "image/png" },
      { url: "/images/the-cross/logo/logo-somente-cruz-transparente-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/images/the-cross/logo/logo-somente-cruz-transparente-512.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${poppins.variable}`}>

        <Header />

        {children}

        <Footer />
      </body>
    </html>
  );
}
