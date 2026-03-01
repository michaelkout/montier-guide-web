import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "montier. guide — Book any restaurant on earth",
  description:
    "Talk or type. Monti finds the perfect restaurant and books it for you. Free forever.",
  openGraph: {
    title: "montier. guide",
    description: "Book any restaurant on earth. Free forever.",
    url: "https://montierguide.com",
    siteName: "montier. guide",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "montier. guide",
    description: "Book any restaurant on earth. Free forever.",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0A0A0A] text-[#F5F5F5] antialiased">
        {children}
      </body>
    </html>
  );
}
