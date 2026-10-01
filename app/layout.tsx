import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Asset Orbit · 나의 자산 우주',
  description: '흩어진 자산을 하나의 궤도로 연결하는 개인 자산관리 서비스',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
