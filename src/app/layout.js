import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "AI-waaier Opdracht Omvormer",
  description: "Vorm bestaande opdrachten om naar de verschillende categorieën van de AI-waaier.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="nl" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
