import type { Metadata } from "next";
// import { Manrope, Inter } from "next/font/google"; // Comentado: causa erro de build no Vercel (next/font Google loader)
// Usando fontes do sistema como fallback para garantir build remoto
const manrope = {
  variable: "--font-manrope",
  // fallback: "Manrope, 'Segoe UI', Tahoma, Arial, sans-serif"
};
const inter = {
  variable: "--font-inter",
  // fallback: "Inter, 'Segoe UI', Tahoma, Arial, sans-serif"
};
import Sidebar from "@/components/Sidebar";
import AiChatPopup from "@/components/AiChatPopup";
import { ToastProvider } from "@/components/Toast";
import { ThemeProvider } from "@/components/ThemeProvider";
import TitleSync from "@/components/TitleSync";
import ErrorBoundary from "@/components/ErrorBoundary";
import ParallaxBg from "@/components/ParallaxBg";
import PageTransition from "@/components/PageTransition";
import "./globals.css";

export const metadata: Metadata = {
  title: "MVP Psicologia",
  description: "Prontuário, agenda e evoluções para psicólogos - MVP",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/icon-192.png",
  },
  themeColor: "#041214",
  viewport: "width=device-width, initial-scale=1.0",
};

export const viewport = {
  themeColor: "#041214",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${inter.variable}`}>
      <body className={`font-sans bg-[var(--background)] text-[var(--foreground)] antialiased flex min-h-screen overflow-y-auto app-premium-bg`} style={{ fontFamily: "var(--font-inter), var(--font-manrope), system-ui, sans-serif" }}>
        <script dangerouslySetInnerHTML={{ __html: "(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.setAttribute('data-theme',t);var a=localStorage.getItem('accent');if(a){if(a.indexOf('custom:')===0){var p=a.slice(7).split(',').map(Number),h=p[0],s=p[1],l=p[2],r=document.documentElement;if(!isNaN(h)&&!isNaN(s)&&!isNaN(l)){r.style.setProperty('--primary','hsl('+h+', '+s+'%, '+l+'%)');r.style.setProperty('--primary-hover','hsl('+h+', '+s+'%, '+Math.max(0,l-8)+'%)');r.style.setProperty('--primary-strong','hsl('+h+', '+s+'%, '+Math.max(0,l-16)+'%)');r.style.setProperty('--primary-bright','hsl('+h+', '+Math.max(0,s-10)+'%, '+Math.min(100,l+16)+'%)');r.style.setProperty('--primary-dim','hsla('+h+', '+s+'%, '+l+'%, 0.12)');}}else{document.documentElement.setAttribute('data-accent',a);}}}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();" }} />
        <ThemeProvider>
          <TitleSync />
          <ParallaxBg />
          <Sidebar />
          <AiChatPopup />
          <main className="flex-1 flex flex-col h-full overflow-y-auto pt-14 md:pt-0">
            <ToastProvider>
              <ErrorBoundary>
                <PageTransition>{children}</PageTransition>
              </ErrorBoundary>
            </ToastProvider>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
