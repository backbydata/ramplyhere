import { Metadata } from 'next';
import { Cog, LifeBuoy, Rocket, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Automation & Implementation Services | Ramply Work',
  description:
    'Ramply Work delivers automation sprints, analytics enablement, and customer engagement programs with hands-on implementation led by founder Numan Ashraf.'
};

const services = [
  {
    title: 'Automation sprints',
    icon: Rocket,
    description: 'Map your workflows, build automation, and deploy guardrails in 4-week sprints designed for momentum.',
    outcomes: ['Workflow blueprint', 'Automation build + QA', 'Team training & documentation']
  },
  {
    title: 'Analytics enablement',
    icon: Sparkles,
    description: 'Centralize data, design dashboards, and align leadership with insight-driven rituals.',
    outcomes: ['Data audit & architecture', 'Dashboard & alert build', 'Enablement workshops']
  },
  {
    title: 'Customer engagement programs',
    icon: LifeBuoy,
    description: 'Design loyalty, referral, and lifecycle programs that keep customers close and revenue compounding.',
    outcomes: ['Customer journey strategy', 'Lifecycle campaign build', 'Performance instrumentation']
  }
];

const process = [
  'Discovery & prioritization workshop with Numan Ashraf',
  'Systems and data integration with dedicated implementation team',
  'Launch playbooks, QA, and enablement',
  'Iteration cycles, measurement, and optimization'
];

export default function ServicesPage() {
  return (
    <div className="px-4 py-16 md:px-6">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <Cog className="h-10 w-10 text-primary" />
        <h1 className="mt-6 text-4xl font-semibold">Hands-on services that move the needle</h1>
        <p className="mt-4 text-base text-foreground/70">
          Ramply Work is your embedded automation team. We partner with founders and operators to build systems that create
          compounding value and unlock time for strategic work.
        </p>
      </div>

      <div className="mx-auto mt-14 grid w-full max-w-6xl gap-8 md:grid-cols-3">
        {services.map((service) => (
          <div key={service.title} className="flex flex-col rounded-3xl border border-emerald-100 bg-white p-8 shadow-sm">
            <service.icon className="h-8 w-8 text-primary" />
            <h2 className="mt-4 text-2xl font-semibold">{service.title}</h2>
            <p className="mt-3 text-sm text-foreground/70">{service.description}</p>
            <ul className="mt-6 space-y-2 text-sm text-foreground/70">
              {service.outcomes.map((outcome) => (
                <li key={outcome}>• {outcome}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <section className="mx-auto mt-20 flex w-full max-w-5xl flex-col gap-6 rounded-3xl border border-emerald-100 bg-white p-8 md:flex-row md:items-center md:justify-between md:p-12">
        <div className="space-y-3">
          <h2 className="text-3xl font-semibold">Our implementation rhythm</h2>
          <p className="text-base text-foreground/70">
            We combine consulting with doing. Every engagement includes strategy, implementation, and iteration so that your
            team sees results fast and feels confident sustaining them.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-foreground/70">
            {process.map((step) => (
              <li key={step}>• {step}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-primary/10 p-6 text-sm text-foreground/80">
          <h3 className="text-lg font-semibold text-foreground">What you can expect</h3>
          <p className="mt-3">• Dedicated Slack/Teams channel for daily collaboration</p>
          <p>• Weekly leadership standups with metrics review</p>
          <p>• Shared project board with transparent priorities</p>
          <p>• Outcome-based fees aligned to growth milestones</p>
        </div>
      </section>

      <div className="mx-auto mt-16 flex w-full max-w-4xl flex-col items-center gap-4 rounded-3xl bg-primary/10 p-10 text-center">
        <h3 className="text-2xl font-semibold">Build with a partner who ships</h3>
        <p className="text-base text-foreground/70">
          Tell us about your goals and we will craft an automation roadmap that blends quick wins with long-term capability.
        </p>
        <Button asChild size="lg">
          <Link href="/contact">Start a project</Link>
        </Button>
      </div>
    </div>
  );
}
