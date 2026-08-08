import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-6 py-20">
      <div className="flex flex-col gap-3">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">BudgetMyBS</h1>
        <p className="text-lg text-muted-foreground">
          A local-first budgeting app for tracking expenses and understanding your spending.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>What it does</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="flex flex-col gap-3 text-base text-foreground">
            <li className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
              <span>Tracks your budget and expenses locally on your device, not on a remote server.</span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
              <span>Optionally connects to Splitwise to split expenses with other people.</span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
              <span>Includes an AI chat, powered by Google Gemini, for insights about your finances.</span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <Badge
        role="status"
        variant="secondary"
        className="h-auto w-fit cursor-default gap-2 px-4 py-1.5 text-sm font-medium text-muted-foreground"
      >
        <span aria-hidden="true" className="size-1.5 rounded-full bg-muted-foreground/60" />
        Coming soon on the App Store
      </Badge>
    </section>
  );
}
