import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { ThemeProvider, ThemeScript } from "@/components/common/theme";
import "@/styles/globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AddYatra | Mobile LED Advertising in Bhopal",
    template: "%s | AddYatra",
  },
  description:
    "Advertise on moving LED screens across Bhopal with weekly and monthly mobile advertising plans.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className={`${dmSans.variable} font-sans antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
