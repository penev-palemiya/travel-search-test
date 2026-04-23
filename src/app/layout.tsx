import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { SvgSprite } from '@/components/primitives/SvgSprite';
import '@/styles/global.scss';

export const metadata: Metadata = {
  title: 'Hotels & Countries',
  description: 'Frontend test assignment',
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <SvgSprite />
        <main className="app-shell">
          <div className="app-container">{children}</div>
        </main>
      </body>
    </html>
  );
}
