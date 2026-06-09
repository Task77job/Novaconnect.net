import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'LeadsHub - Earn Smart, Live Better',
    description: 'Earn daily through tasks, referrals, and sponsored activities. Build your wealth effortlessly on a premium digital platform.',
    icons: {
        icon: '/favicon.ico',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className="bg-white dark:bg-slate-950">
                {children}
            </body>
        </html>
    );
}
