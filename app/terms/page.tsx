import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { termsSections } from './sections';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'The terms governing your use of BudgetMyBS, including the AI-advice disclaimer, third-party services, and limitation of liability.',
};

export default function TermsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Terms of Service</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: August 8, 2026</p>

      <p className="mt-8 leading-7">
        These Terms of Service (&ldquo;Terms&rdquo;) govern your use of BudgetMyBS (&ldquo;the app&rdquo;), which is
        developed and operated by Sumrit Grover, an individual developer &mdash; not a company. By downloading,
        installing, or using the app, you agree to these Terms. If you do not agree to these Terms, do not use the app.
      </p>

      {termsSections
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
