import type { Metadata, Viewport } from "next";
import { Roboto, Source_Serif_4 } from "next/font/google";
import "./globals.css";

// Texto em Roboto (pedido 2026-08-31); títulos com serifa ao estilo do
// Claude (pedido 2026-10-21: "usa um estilo do design do Claude").
const sans = Roboto({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const serif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "À Nossa! — Admin",
  description: "Painel de administração da À Nossa!.",
  applicationName: "À Nossa! Admin",
  // iPhone/iPad: "Adicionar ao ecrã principal" abre em ecrã inteiro, como app.
  appleWebApp: { capable: true, title: "Admin", statusBarStyle: "default" },
  formatDetection: { telephone: false },
  other: { "mobile-web-app-capable": "yes" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f5" },
    { media: "(prefers-color-scheme: dark)", color: "#262624" },
  ],
};

// Aplica o tema escolhido (claro/escuro/sistema) antes de pintar, para não
// piscar ao abrir. Só lê uma preferência local deste navegador.
const themeScript = `try{var t=localStorage.getItem('admin-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-PT" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body style={{ fontFamily: "var(--font-sans)" }}>{children}</body>
    </html>
  );
}
