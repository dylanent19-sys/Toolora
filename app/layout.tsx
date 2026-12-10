import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Toolora AI — Discover the best AI tools', description: 'Explore AI tools for writing, design, video, productivity, research and more.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
