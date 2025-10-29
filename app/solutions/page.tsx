import { Metadata } from 'next';
import { Building, Factory, Laptop, ShoppingCart, Truck } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Industry Solutions | Ramply Work',
  description:
    'Ramply Work tailors automation and customer intelligence solutions for SaaS, retail, hospitality, healthcare, and more.'
};

const solutions = [
  {
    industry: 'SaaS & Software',
    icon: Laptop,
    description: 'Improve onboarding, reduce churn, and scale customer success with automation-first revenue operations.',
    highlights: ['Predictive churn scoring', 'Automated success playbooks', 'Expansion revenue dashboards']
  },
  {
    industry: 'Retail & E-commerce',
    icon: ShoppingCart,
    description: 'Blend online and in-store data to deliver personalized offers and boost repeat visits.',
    highlights: ['Unified customer profiles', 'Automated loyalty & SMS', 'Merchandising performance alerts']
  },
  {
    industry: 'Hospitality & Travel',
    icon: Building,
    description: 'Elevate guest experiences with unified data, direct booking campaigns, and staff automation.',
    highlights: ['Guest journey automation', 'Revenue management intelligence', 'Housekeeping and maintenance workflows']
  },
  {
    industry: 'Healthcare & Wellness',
    icon: Factory,
    description: 'Increase appointment utilization, streamline billing, and personalize care journeys.',
    highlights: ['Digital intake & reminders', 'Patient experience dashboards', 'Revenue cycle automation']
  },
  {
    industry: 'Logistics & Field Services',
    icon: Truck,
    description: 'Gain visibility across fleets and field teams with real-time dashboards and proactive communications.',
    highlights: ['Route optimization automation', 'Exception alerts & communication', 'Profitability dashboards']
  }
];

export default function SolutionsPage() {
  return (
    <div className="px-4 py-16 md:px-6">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <h1 className="text-4xl font-semibold">Industry solutions built on Ramply Connect</h1>
        <p className="mt-4 text-base text-foreground/70">
          Every industry has unique signals. Ramply Work tailors the Ramply Connect ecosystem to your workflows, compliance
          requirements, and customer expectations.
        </p>
      </div>

      <div className="mx-auto mt-14 grid w-full max-w-6xl gap-8 md:grid-cols-2">
        {solutions.map((solution) => (
          <div key={solution.industry} className="flex flex-col justify-between rounded-3xl border border-emerald-100 bg-white p-8 shadow-sm">
            <div>
              <solution.icon className="h-8 w-8 text-primary" />
              <h2 className="mt-4 text-2xl font-semibold">{solution.industry}</h2>
              <p className="mt-3 text-sm text-foreground/70">{solution.description}</p>
              <ul className="mt-4 space-y-2 text-sm text-foreground/70">
                {solution.highlights.map((highlight) => (
                  <li key={highlight}>• {highlight}</li>
                ))}
              </ul>
            </div>
            <Button asChild className="mt-6 w-fit">
              <Link href="/contact">Talk with our team</Link>
            </Button>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-16 flex w-full max-w-4xl flex-col items-center gap-4 rounded-3xl bg-primary/10 p-10 text-center">
        <h3 className="text-2xl font-semibold">Not seeing your industry?</h3>
        <p className="text-base text-foreground/70">
          We have playbooks for manufacturing, real estate, education, fitness, salons, construction, and more. Share your
          priorities and we will build a tailored roadmap.
        </p>
        <Button asChild size="lg">
          <Link href="/health-score">Explore the health assessment</Link>
        </Button>
      </div>
    </div>
  );
}
