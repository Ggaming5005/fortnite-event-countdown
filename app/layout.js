import localFont from "next/font/local";
import "./globals.css";

const display = localFont({
  src: "./fonts/barlow-condensed-black-italic.woff2",
  style: "italic",
  weight: "900",
  variable: "--font-display",
  display: "swap",
});

const digits = localFont({
  src: "./fonts/barlow-condensed-bold.woff2",
  weight: "700",
  variable: "--font-digits",
  display: "swap",
});

export const metadata = {
  title: "Treasure Hours & Out of Time · Unofficial Fortnite Countdown",
  icons: { icon: "data:," },
  description: "Count down to the final 10× Treasure Hours, doors opening, and Fortnite’s Out of Time Chapter 7 finale on December 5, 2026.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={display.variable + " " + digits.variable}>
      <body>{children}</body>
    </html>
  );
}
