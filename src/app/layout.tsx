import type { Metadata } from 'next';
import './globals.css';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { Toaster } from '@/components/ui/toaster';
import { VolcanoesProvider } from '@/context/volcanoes-context';
import { LanguageProvider } from '@/context/language-context';

export const metadata: Metadata = {
  title: 'Volcano IA',
  description: 'Sistema de alerta temprana para actividad volcánica.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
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
        </LanguageProvider>
        <Toaster />
      </body>
    </html>
  );
}
