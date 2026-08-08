import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';

export type PrivacySection = {
  id: string;
  rank: number;
  enabled: boolean;
  title: string;
  content: ReactNode;
};

export const privacySections: PrivacySection[] = [
  {
    id: 'information-we-collect',
    rank: 1,
    enabled: true,
    title: 'Information We Collect',
    content: (
      <p className="leading-7">
        Your financial and transaction data (accounts, transactions, budgets, and categories) is stored locally on your
        device using SQLite. This local database is the app&rsquo;s primary and default data store. There is no
        BudgetMyBS backend server that your financial data is uploaded to or stored on &mdash; we do not operate a
        server that receives or retains your budgeting data.
      </p>
    ),
  },
  {
    id: 'third-party-services',
    rank: 2,
    enabled: true,
    title: 'Third-Party Services',
    content: (
      <>
        <p className="leading-7">
          The app offers two optional integrations that involve sending data to third parties. Both are opt-in &mdash;
          if you never enable them, no data is shared with these services.
        </p>

        <div className="space-y-2">
          <h3 className="flex items-center gap-2 font-medium">
            Splitwise <Badge variant="secondary">Optional</Badge>
          </h3>
          <p className="leading-7">
            If you choose to connect your Splitwise account, the app uses Splitwise&rsquo;s OAuth2 sign-in to establish
            a connection and then syncs expenses bidirectionally between BudgetMyBS and Splitwise, so shared expenses
            stay consistent in both places. This integration is entirely user-initiated &mdash; it is off by default
            &mdash; and you can disconnect it at any time from within the app, which stops any further data exchange
            with Splitwise. Data you share via this integration is subject to Splitwise&rsquo;s own privacy practices;
            see{' '}
            <a
              href="https://www.splitwise.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2 hover:no-underline"
            >
              Splitwise&rsquo;s Privacy Policy
            </a>{' '}
            for details on how they handle it.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="flex items-center gap-2 font-medium">
            Google Gemini API (AI chat &amp; advice) <Badge variant="secondary">Optional</Badge>
          </h3>
          <p className="leading-7">
            The app&rsquo;s AI-powered financial chat and advice features are built on Google&rsquo;s Gemini API. When
            you use these features, the text of your prompt &mdash; which typically includes financial context needed to
            give you a relevant answer &mdash; leaves your device and is sent to Google for processing. This integration
            is subject to{' '}
            <a
              href="https://ai.google.dev/gemini-api/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2 hover:no-underline"
            >
              Google&rsquo;s Gemini API Additional Terms of Service
            </a>
            .
          </p>
          <p className="leading-7">
            <strong>Please read this plainly:</strong> on the free (unpaid) tier of the Gemini API, Google&rsquo;s terms
            permit human reviewers to access the content you send, and permit Google to use that content to improve its
            products, including model training. We are not downplaying this &mdash; if you would not want a
            prompt&rsquo;s content reviewed by a person or used to improve Google&rsquo;s products, do not include that
            detail in your chat prompts.
          </p>
        </div>
      </>
    ),
  },
  {
    id: 'notifications',
    rank: 3,
    enabled: true,
    title: 'Notifications',
    content: (
      <p className="leading-7">
        &ldquo;Impulse Buy Cooldown&rdquo; reminders and other in-app reminders are scheduled 100% locally on your
        device using your phone&rsquo;s operating system notification scheduler. No push notification server or other
        remote server is involved in scheduling or delivering these reminders &mdash; nothing about when or why a
        reminder fires is sent anywhere.
      </p>
    ),
  },
  {
    id: 'analytics-crash-reporting',
    rank: 4,
    enabled: true,
    title: 'Analytics & Crash Reporting',
    content: (
      <p className="leading-7">
        The app does not currently use any analytics or crash-reporting SDK. We do not track your usage of the app or
        collect crash diagnostics through any third-party service.
      </p>
    ),
  },
  {
    id: 'data-deletion',
    rank: 5,
    enabled: true,
    title: 'Data Deletion',
    content: (
      <p className="leading-7">
        Because your financial data lives locally on your device, uninstalling the app permanently deletes all of that
        local data. If you have connected Splitwise, disconnecting it within the app revokes BudgetMyBS&rsquo;s access
        to your Splitwise account &mdash; you can also revoke access directly from your Splitwise account settings.
      </p>
    ),
  },
  {
    id: 'worldwide-distribution-rights',
    rank: 6,
    enabled: true,
    title: 'Worldwide Distribution & Your Rights',
    content: (
      <>
        <p className="leading-7">
          BudgetMyBS is distributed worldwide via the Apple App Store. Regardless of where you live, we want you to know
          the basics of how your data is handled:
        </p>
        <ul className="list-disc space-y-2 pl-6 leading-7">
          <li>We do not sell your personal data to anyone, ever.</li>
          <li>
            Your core financial data stays on your device under your control; we simply don&rsquo;t hold a copy of it.
          </li>
          <li>
            For any data held by a third party you&rsquo;ve connected (such as Splitwise or Google), you can exercise
            your rights to access or request deletion of that data directly with that third party, using their own
            privacy tools or support channels.
          </li>
          <li>
            You can reach out to us any time with questions about your data or this policy &mdash; see Contact Us below.
          </li>
        </ul>
        <p className="leading-7">
          This is a simple, plain-language summary rather than exhaustive legal text, reflecting that BudgetMyBS is
          built and operated by a single independent developer, not a large organization.
        </p>
      </>
    ),
  },
  {
    id: 'india-dpdp-act',
    rank: 7,
    enabled: true,
    title: 'For Users in India (Digital Personal Data Protection Act)',
    content: (
      <>
        <p className="leading-7">
          BudgetMyBS is operated by an individual developer based in India, so this section adds disclosures relevant
          under India&rsquo;s Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;) for users in India,
          alongside the disclosures already given elsewhere on this page.
        </p>
        <p className="leading-7">
          Under the DPDP Act, Sumrit Grover acts as the &ldquo;Data Fiduciary&rdquo; for personal data shared with the
          optional third-party integrations described above (Splitwise and Google Gemini). BudgetMyBS itself does not
          act as a fiduciary over your core budgeting data, since that data is stored only locally on your device and is
          never transmitted to or processed by us.
        </p>
        <p className="leading-7">
          This Privacy Policy is intended to serve as the itemized notice of what data is collected or shared and why,
          as described in the sections above. Choosing to connect Splitwise or use the AI chat features is an
          affirmative, opt-in action that constitutes your consent to that specific data sharing for that specific
          purpose &mdash; you can withdraw this consent at any time by disconnecting Splitwise or simply not using the
          AI chat features.
        </p>
        <p className="leading-7">
          As a &ldquo;Data Principal&rdquo; under the DPDP Act, you have the right to seek information about how your
          personal data is processed, request correction or erasure of it, and raise a grievance about how it&rsquo;s
          handled. You can do any of this by contacting us &mdash; see Contact Us below.
        </p>
        <p className="leading-7">
          Because your core financial data never leaves your device and BudgetMyBS operates no server that stores it,
          the practical scope of any BudgetMyBS-side data breach is limited. Any breach at Splitwise or Google would be
          governed by their own breach-notification obligations, not ours.
        </p>
        <p className="leading-7">
          To be plain about it: this section is a good-faith disclosure reflecting how the app actually works, not a
          substitute for professional legal advice, and it has not been certified by a lawyer as fully DPDP-compliant.
        </p>
      </>
    ),
  },
  {
    id: 'contact',
    rank: 8,
    enabled: true,
    title: 'Contact Us',
    content: (
      <p className="leading-7">
        For any questions about this Privacy Policy or how your data is handled, email{' '}
        <a
          href="mailto:sumritgrover25@gmail.com"
          className="text-primary underline underline-offset-2 hover:no-underline"
        >
          sumritgrover25@gmail.com
        </a>
        . This inbox is independent of any Apple Developer account and is monitored directly by the developer.
      </p>
    ),
  },
];
