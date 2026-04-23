import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { Providers } from '@/app/providers';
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
        <Providers>
          <SvgSprite />
          <main className="app-shell">
            <div className="app-container">{children}</div>
          </main>
        </Providers>
      </body>
    </html>
  );
}
