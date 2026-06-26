import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bridge AI — Neurodivergent Communication Copilot",
  description:
    "Decode confusing messages, express your thoughts clearly, and rehearse hard conversations. An AI accessibility tool that reduces the cognitive load of communication.",
};

export const viewport: Viewport = {
  themeColor: "#0c9aa6",
  width: "device-width",
  initialScale: 1,
};

// Set the theme class before paint to avoid a flash of the wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem('bridge-ai:theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||(!t&&m)){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="mesh-bg" aria-hidden />
        {children}
      </body>
    </html>
  );
}
