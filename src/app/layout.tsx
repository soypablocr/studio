
import './globals.css';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { Toaster } from '@/components/ui/toaster';
import { VolcanoesProvider } from '@/context/volcanoes-context';
import { LanguageProvider, useLanguage } from '@/context/language-context';
import { Inter } from 'next/font/google';


const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

function AppProviders({ children }: { children: React.ReactNode }) {
  "use client";
  return (
      <LanguageProvider>
        <VolcanoesProvider>
          <SidebarProvider>
            <Sidebar className="no-print">
              <SidebarNav />
            </Sidebar>
            <SidebarInset>
              {children}
            </SidebarInset>
          </SidebarProvider>
        </VolcanoesProvider>
        <Toaster />
      </LanguageProvider>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} dark`}>
       <head>
        <title>Volcano IA</title>
        <meta name="description" content="Sistema de alerta temprana para actividad volcánica." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
