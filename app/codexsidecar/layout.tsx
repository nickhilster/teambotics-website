import type { Metadata } from "next";

// CodexSidecar carries its own product icon. The root layout declares the
// TeamBotics handshake explicitly, which suppresses nested file-convention
// icons, so the override has to be explicit here too. icon.png and
// apple-icon.png beside this file are the shipped product assets.
export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/codexsidecar/sidecar-icon.svg", type: "image/svg+xml" },
      { url: "/codexsidecar/icon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/codexsidecar/icon.png",
    apple: "/codexsidecar/apple-icon.png",
  },
};

export default function CodexSidecarLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
