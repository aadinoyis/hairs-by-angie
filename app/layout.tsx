import type { Metadata } from "next";
import LocalFont from "next/font/local";
import "./globals.css";
import Header from "./components/ui/header";
import Footer from "./components/ui/footer";
import CartProvider from "./context/cart";

export const amaranteFont = LocalFont({
  src: "../public/fonts/Amarante-Regular.ttf",
  display: "swap",
  variable: "--font-amarante",
})

export const instrumentalSerif = LocalFont({
  src: "../public/fonts/InstrumentSerif-Regular.ttf",
  display: "swap",
  variable: "--font-instrumental-serif"
})

export const metadata: Metadata = {
  title: "Hairs By Angie",
  description: "Hair style and wigs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${amaranteFont.variable} ${instrumentalSerif.variable} antialiased`}
      >
        <CartProvider>
        <Header/>
        {children}
        <Footer/>
        </CartProvider>
      </body>
    </html>
  );
}
