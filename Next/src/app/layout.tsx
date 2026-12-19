import type { Metadata } from "next";
import appConfig from "../../../apertune.json";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:" + appConfig.next.port),
  title: {
    default: "Apertune",
    template: "Apertune | %s",
  },
  description: "Self hosted music streaming service",
  applicationName: "Apertune",
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Apertune",
    description: "Self hosted music streaming service",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Apertune" }],
  },
  twitter: {
    card: "summary",
    title: "Apertune",
    description: "Self hosted music streaming service",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
