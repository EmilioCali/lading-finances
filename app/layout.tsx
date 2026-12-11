import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "lading-finances",
  description: "Placeholder",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-GT">
      <body>{children}</body>
    </html>
  );
}
