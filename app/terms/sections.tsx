import type { ReactNode } from 'react';

export type TermsSection = {
  id: string;
  rank: number;
  enabled: boolean;
  title: string;
  content: ReactNode;
};

export const termsSections: TermsSection[] = [
  {
    id: 'eligibility',
    rank: 1,
    enabled: true,
    title: 'Eligibility',
    content: (
      <p className="leading-7">
        You must be at least 18 years old to use BudgetMyBS. By downloading, installing, or using the app, you represent
        and warrant that you meet this minimum age requirement. The app is not directed at, and should not be used by,
        anyone under 18.
      </p>
    ),
  },
  {
    id: 'ai-generated-advice',
    rank: 2,
    enabled: true,
    title: 'AI-Generated Advice Is Not Financial Advice',
    content: (
      <>
        <p className="leading-7">
          BudgetMyBS includes AI-powered chat and insight features built on Google&rsquo;s Gemini API. These features
          generate financial commentary, suggestions, and insights based on the data and prompts you provide.
        </p>
        <p className="leading-7">
          <strong>
            This AI-generated output is informational only. It is not licensed financial advice, and it is not a
            substitute for advice from a qualified, licensed financial professional
          </strong>{' '}
          (such as a licensed financial advisor, accountant, or tax professional). You should not rely on it as the sole
          basis for any financial decision. BudgetMyBS does not provide licensed financial advice, does not move money
          or execute transactions on your behalf, and does not store payment credentials such as card or bank account
          numbers.
        </p>
      </>
    ),
  },
  {
    id: 'third-party-services',
    rank: 3,
    enabled: true,
    title: 'Third-Party Services',
    content: (
      <p className="leading-7">
        The app integrates with two third-party services: Splitwise, for optional bidirectional expense syncing, and
        Google Gemini, for AI chat and insight features. These integrations are governed by each provider&rsquo;s own
        terms of service and privacy policy, both linked from our{' '}
        <a
          href="/privacy#third-party-services"
          className="text-primary underline underline-offset-2 hover:no-underline"
        >
          Privacy Policy
        </a>
        . Once your data reaches Splitwise or Google, its handling is governed by that provider&rsquo;s own policies,
        not by us. BudgetMyBS is not liable for the conduct, availability, accuracy, or security of these third-party
        services.
      </p>
    ),
  },
  {
    id: 'no-warranty',
    rank: 4,
    enabled: true,
    title: 'No Warranty',
    content: (
      <p className="leading-7">
        The app is provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo; without warranties of any kind, whether
        express or implied, including without limitation any implied warranties of merchantability, fitness for a
        particular purpose, accuracy, or non-infringement. We do not warrant that the app will be uninterrupted,
        error-free, or free of harmful components.
      </p>
    ),
  },
  {
    id: 'limitation-of-liability',
    rank: 5,
    enabled: true,
    title: 'Limitation of Liability',
    content: (
      <p className="leading-7">
        To the maximum extent permitted by law, Sumrit Grover and BudgetMyBS shall not be liable for any indirect,
        incidental, special, consequential, or punitive damages, or any loss of data, revenue, or profits, arising out
        of or related to your use of, or inability to use, the app &mdash; including damages arising from AI-generated
        content or from any third-party service the app integrates with.
      </p>
    ),
  },
  {
    id: 'termination',
    rank: 6,
    enabled: true,
    title: 'Termination',
    content: (
      <p className="leading-7">
        You may stop using the app at any time, including by uninstalling it from your device. We may discontinue,
        suspend, or modify the app or any part of its functionality at any time, with or without notice, for any reason.
      </p>
    ),
  },
  {
    id: 'changes-to-terms',
    rank: 7,
    enabled: true,
    title: 'Changes to These Terms',
    content: (
      <p className="leading-7">
        We may update these Terms from time to time. When we do, we will revise the &ldquo;Last updated&rdquo; date at
        the top of this page. Your continued use of the app after any change to these Terms constitutes your acceptance
        of the revised Terms.
      </p>
    ),
  },
  {
    id: 'governing-law',
    rank: 8,
    enabled: true,
    title: 'Governing Law',
    content: (
      <p className="leading-7">
        These Terms are governed by, and construed in accordance with, the laws of India, without regard to its
        conflict-of-laws principles.
      </p>
    ),
  },
];
