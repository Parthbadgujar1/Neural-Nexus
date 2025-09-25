import type { Metadata } from 'next';
import '../globals.css';
import { cn } from '@/lib/utils';
import {
  Sidebar,
  SidebarContent,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import AppSidebar from '@/components/layout/sidebar';
import AppHeader from '@/components/layout/header';
import { Toaster } from '@/components/ui/toaster';
import {NextIntlClientProvider, useMessages} from 'next-intl';

export const metadata: Metadata = {
  title: 'Neural Nexus',
  description: 'Your safe space for mental wellness.',
};

export default function RootLayout({
  children,
  params: {locale}
}: Readonly<{
  children: React.ReactNode;
  params: {locale: string};
}>) {
  const messages = useMessages();
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className={cn(
          'min-h-screen bg-background font-body antialiased',
          'font-body'
        )}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <SidebarProvider>
            <Sidebar>
              <SidebarContent>
                <AppSidebar />
              </SidebarContent>
            </Sidebar>
            <SidebarInset>
              <AppHeader />
              <main className="p-4 lg:p-6">{children}</main>
            </SidebarInset>
          </SidebarProvider>
          <Toaster />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
