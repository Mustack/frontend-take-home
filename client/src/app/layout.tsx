import type { Metadata } from 'next';
import { Theme } from '@radix-ui/themes';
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
        <Theme accentColor="violet" grayColor="gray" radius="medium">
          {children}
        </Theme>
      </body>
    </html>
  );
}
