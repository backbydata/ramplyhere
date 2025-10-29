import { Metadata } from 'next';
import Image from 'next/image';
import { Award, Compass, Lightbulb, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Ramply Work & Numan Ashraf',
  description:
    'Learn the Ramply Work story. Founder Numan Ashraf leads a team focused on automation, analytics, and customer engagement for growing businesses.'
};

const values = [
  {
    icon: Compass,
    title: 'Operator-first mindset',
    description: 'We partner with founders as an extension of their team, prioritizing outcomes over deliverables.'
  },
  {
    icon: Lightbulb,
    title: 'Bias for clarity',
    description: 'Every automation, dashboard, and campaign must create clarity for teams making fast decisions.'
  },
  {
    icon: Users,
    title: 'Momentum through collaboration',
    description: 'We build alongside your team to transfer knowledge and co-create sustainable growth systems.'
  }
];

export default function AboutPage() {
  return (
    <div className="px-4 py-16 md:px-6">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <h1 className="text-4xl font-semibold">Founder-led, implementation obsessed</h1>
        <p className="mt-4 text-base text-foreground/70">
          Ramply Work was founded by Numan Ashraf to help modern operators automate workflows, harness customer intelligence, and
          grow with confidence. We believe growth comes from pairing insight with action.
        </p>
      </div>

      <div className="mx-auto mt-14 grid w-full max-w-5xl gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div className="space-y-4 text-sm leading-relaxed text-foreground/80">
          <p>
            Numan has led growth, operations, and product teams for over a decade. After designing systems that scaled franchises,
            D2C brands, SaaS companies, and service businesses, he built Ramply Work to make automation accessible to every
            ambitious founder.
          </p>
          <p>
            The Ramply Work team blends strategists, automation architects, analysts, and creative technologists. We align on
            clear metrics, build the stack, and embed rituals that keep teams focused on what matters.
          </p>
          <p>
            When we engage, you get more than a deck—you get an accountable partner who ships and iterates with you.
          </p>
        </div>
        <div className="relative mx-auto h-80 w-64 overflow-hidden rounded-3xl border border-emerald-100 bg-primary/10">
          <Image
            src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80"
            alt="Portrait of Numan Ashraf"
            fill
            style={{ objectFit: 'cover' }}
          />
        </div>
      </div>

      <section className="mx-auto mt-20 grid w-full max-w-6xl gap-8 md:grid-cols-3">
        {values.map((value) => (
          <div key={value.title} className="rounded-3xl border border-emerald-100 bg-white p-8 shadow-sm">
            <value.icon className="h-8 w-8 text-primary" />
            <h2 className="mt-4 text-xl font-semibold">{value.title}</h2>
            <p className="mt-3 text-sm text-foreground/70">{value.description}</p>
          </div>
        ))}
      </section>

      <div className="mx-auto mt-16 flex w-full max-w-4xl flex-col items-center gap-3 rounded-3xl bg-primary/10 p-10 text-center">
        <Award className="h-10 w-10 text-primary" />
        <h3 className="text-2xl font-semibold">Ready to build together?</h3>
        <p className="text-base text-foreground/70">
          Schedule a call with Numan to align on your growth goals and design a roadmap that combines automation, insight, and
          engagement.
        </p>
      </div>
    </div>
  );
}
