import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Checkout Abandon Heatmap — Visual Drop-off Analytics for Shopify",
  description: "Track where customers abandon your Shopify checkout with visual heatmaps and funnel analytics. Recover lost revenue starting at $19/mo."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a349eb78-f67b-40b2-9dac-68a89f4a717c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
