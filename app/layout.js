import { Cinzel, Montserrat } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-display",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata = {
  title: "Succes Store | La Tienda de Ropa Exclusiva",
  description:
    "Succes Store — ropa, jiles, zapatos y accesorios exclusivos. Hellstar, God Speed, Nike, Adidas y más. Estilo que habla por ti.",
  openGraph: {
    title: "Succes Store | La Tienda de Ropa Exclusiva",
    description:
      "Ropa, jiles, zapatos y accesorios exclusivos. Hellstar, God Speed, Nike, Adidas y más.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${cinzel.variable} ${montserrat.variable}`}>
        {children}
      </body>
    </html>
  );
}
