import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Funiverse | 나의 금융 우주', description: '작은 기록이 모여 나만의 금융 우주가 됩니다.', icons: { icon: '/funiverse-mark.svg' } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ko"><body>{children}</body></html>; }
