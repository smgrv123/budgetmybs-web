import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { privacySections } from './sections';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How BudgetMyBS handles your data: local storage, optional Splitwise sync, Google Gemini AI chat, and notifications.',
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: August 8, 2026</p>

      <p className="mt-8 leading-7">
        BudgetMyBS (&ldquo;the app&rdquo;) is developed and operated by Sumrit Grover, an individual developer &mdash;
        not a company. This Privacy Policy explains what happens to your data when you use the app, in plain language.
        If you have questions after reading it, see{' '}
        <a href="#contact" className="text-primary underline underline-offset-2 hover:no-underline">
          Contact Us
        </a>{' '}
        below.
      </p>

      {privacySections
        .filter((s) => s.enabled)
        .sort((a, b) => a.rank - b.rank)
        .map((s) => (
          <Card key={s.id} id={s.id} className="mt-10">
            <CardHeader>
              <CardTitle>{s.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">{s.content}</CardContent>
          </Card>
        ))}
    </div>
  );
}
