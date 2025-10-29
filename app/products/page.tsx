import { Metadata } from 'next';
import { ArrowRight, BarChart3, Layers, MessageSquareHeart, Radar } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Ramply Connect Products | Ramply Work',
  description:
    'Explore the Ramply Connect ecosystem—Sense, Insight, and Engage. Capture customer data, visualize performance, and deliver personalized experiences.'
};

const products = [
  {
    id: 'sense',
    name: 'Ramply Sense',
    icon: Radar,
    description:
      'Capture customer data at every touchpoint with digital check-ins, QR workflows, and automated visit tracking. Build richer profiles without adding manual work.',
    features: [
      'Digital check-in kiosks, QR codes, and short forms',
      'Visit and dwell-time tracking with consent management',
      'Progressive profiling tied to your CRM and marketing tools',
      'Automated tagging and alerts when VIP customers return'
    ]
  },
  {
    id: 'insight',
    name: 'Ramply Insight',
    icon: BarChart3,
    description:
      'Translate fragmented data into clarity. Visual dashboards show performance across revenue, retention, and loyalty with segment drill-downs and alerts.',
    features: [
      'Executive, operations, and marketing dashboards',
      'Industry benchmarks and pacing alerts',
      'Cohort, retention, and channel attribution analysis',
      'Scenario planning with goal tracking'
    ]
  },
  {
    id: 'engage',
    name: 'Ramply Engage',
    icon: MessageSquareHeart,
    description:
      'Automate offers, promotions, and loyalty programs that feel personal. Trigger the right journey when behavior signals fire.',
    features: [
      'Omnichannel campaigns (email, SMS, WhatsApp, POS)',
      'Loyalty tiers with automated rewards and referrals',
      'Dynamic offers based on spend, visits, and preferences',
      'Triggered playbooks for churn risk and upsell moments'
    ]
  }
];

const layers = [
  {
    title: 'Data foundation',
    description: 'Unified profile across Sense, Insight, and Engage ensures every team works from the same truth.'
  },
  {
    title: 'Automation engine',
    description: 'Visual journey builder orchestrates tasks, communications, and alerts without added headcount.'
  },
  {
    title: 'Expert implementation',
    description: 'Ramply Work leads implementation with playbooks tailored to your industry benchmarks.'
  }
];

export default function ProductsPage() {
  return (
    <div className="px-4 py-16 md:px-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <Layers className="h-10 w-10 text-primary" />
        <h1 className="mt-6 text-4xl font-semibold">Ramply Connect Ecosystem</h1>
        <p className="mt-4 max-w-3xl text-base text-foreground/70">
          Ramply Connect unifies customer data capture, insight, and engagement. Each product is powerful on its own, and
          together they create a modern operating system that keeps your teams aligned and customers loyal.
        </p>
      </div>

      <div className="mx-auto mt-16 grid w-full max-w-6xl gap-10">
        {products.map((product) => (
          <section
            key={product.id}
            id={product.id}
            className="flex flex-col gap-6 rounded-3xl border border-emerald-100 bg-white p-8 md:flex-row md:items-start md:justify-between md:p-12"
          >
            <div className="max-w-xl">
              <product.icon className="h-8 w-8 text-primary" />
              <h2 className="mt-4 text-3xl font-semibold">{product.name}</h2>
              <p className="mt-3 text-base text-foreground/70">{product.description}</p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm text-primary">
                {product.features.map((feature) => (
                  <span key={feature} className="rounded-full bg-primary/10 px-4 py-2">
                    {feature}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-4 rounded-2xl bg-primary/5 p-6 text-left text-sm text-foreground/80 md:w-72">
              <p className="font-semibold text-foreground">Implementation highlights</p>
              <ul className="space-y-2 text-foreground/70">
                <li>• Discovery & blueprint with Numan Ashraf</li>
                <li>• Data integrations & automation build</li>
                <li>• Training, handover, and iteration cycles</li>
              </ul>
              <Button asChild variant="outline">
                <Link href="/contact">
                  Discuss {product.name}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </section>
        ))}
      </div>

      <section className="mx-auto mt-20 flex w-full max-w-6xl flex-col gap-6 rounded-3xl border border-emerald-100 bg-white p-8 md:flex-row md:items-center md:justify-between md:p-12">
        <div className="max-w-xl space-y-3">
          <h2 className="text-3xl font-semibold">One connected stack</h2>
          <p className="text-base text-foreground/70">
            Ramply Connect weaves together data, intelligence, and engagement. We deploy the full stack or prioritize the
            product that delivers the quickest wins.
          </p>
        </div>
        <div className="flex flex-col gap-4 md:w-96">
          {layers.map((layer) => (
            <div key={layer.title} className="rounded-2xl border border-emerald-100 bg-white/60 p-4 shadow-sm">
              <h3 className="text-lg font-semibold">{layer.title}</h3>
              <p className="mt-2 text-sm text-foreground/70">{layer.description}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto mt-16 flex w-full max-w-4xl flex-col items-center gap-4 rounded-3xl bg-primary/10 p-10 text-center">
        <h3 className="text-2xl font-semibold">Ready to build your Ramply Connect roadmap?</h3>
        <p className="text-base text-foreground/70">
          Book a session with Numan Ashraf to prioritize automations, integrations, and experiences that move your metrics.
        </p>
        <Button asChild size="lg">
          <Link href="/contact">Book a strategy call</Link>
        </Button>
      </div>
    </div>
  );
}
