import type { Metadata } from 'next';
import { Theme } from '@/theme';
import '@radix-ui/themes/styles.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'WorkOS Frontend Take-Home',
  description: 'WorkOS Frontend Take-Home',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Theme accentColor="violet">{children}</Theme>
      </body>
    </html>
  );
}
