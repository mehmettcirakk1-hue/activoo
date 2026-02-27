import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Activo — Kaş'ta Unutulmaz Deneyimler",
  description: "Tekne turlarından dalışa, jeep safari'den ada gezilerine — Kaş'ın en iyi aktiviteleri.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}