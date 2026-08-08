import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://budgetmybs.sumritgrover.com'),
  title: {
    default: 'BudgetMyBS',
    template: '%s — BudgetMyBS',
  },
  description: 'Privacy Policy, Terms of Service, and App Store info for BudgetMyBS, a personal budgeting app.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="flex flex-1 flex-col">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
