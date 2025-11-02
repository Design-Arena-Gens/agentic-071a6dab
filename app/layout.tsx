import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "3D Raumplaner",
  description: "Moderner 3D Raumplaner f?r europ?ische Wohnungen",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
