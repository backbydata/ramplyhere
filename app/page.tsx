import Link from 'next/link';
import { ArrowRight, BarChart3, CheckCircle2, MessageSquareHeart, Radar, Workflow } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const features = [
  {
    title: 'Ramply Sense',
    description: 'Capture customer signals with check-ins, QR flows, and digital touchpoints to build real-time intelligence.',
    icon: Radar
  },
  {
    title: 'Ramply Insight',
    description: 'Visualize performance across revenue, retention, and loyalty with curated dashboards and alerts.',
    icon: BarChart3
  },
  {
    title: 'Ramply Engage',
    description: 'Deliver personalized offers, automate loyalty programs, and create memorable customer journeys.',
    icon: MessageSquareHeart
  }
];

const testimonials = [
  {
    quote:
      'Ramply Work helped us automate onboarding, reengage dormant customers, and unlock a 32% uplift in retention in one quarter.',
    name: 'Amelia Carter',
    role: 'Founder, Brightline Retail'
  },
  {
    quote:
      'Numan and team translated our messy data into clear dashboards. Our leadership meetings finally focus on action, not guesswork.',
    name: 'Miguel Rodriguez',
    role: 'COO, SkyTrack Logistics'
  }
];

const faqs = [
  {
    question: 'Who is Ramply Work built for?',
    answer:
      'We support small and medium businesses that want to automate workflows, unlock customer intelligence, and grow with a hands-on partner.'
  },
  {
    question: 'Do you only consult or also implement?',
    answer:
      'We roll up our sleeves alongside your team. We design, implement, and iterate automation programs that stick.'
  },
  {
    question: 'How quickly can we see value?',
    answer:
      'Clients typically ship their first automated journeys in 30 days and see measurable retention and revenue gains within a quarter.'
  }
];

export default function HomePage() {
  return (
    <div className="px-4 pb-16 pt-12 md:px-6">
      <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 text-center">
        <Badge className="bg-primary/10 text-primary">Founder-led automation partner</Badge>
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">
          Automate operations, reveal customer intelligence, and grow with confidence
        </h1>
        <p className="max-w-2xl text-base text-foreground/70 md:text-lg">
          Ramply Work is the implementation team behind Ramply Connect. We combine data capture, insight, and engagement tools so
          you can scale the right experiences at the right time. Led by founder Numan Ashraf, we partner with operators to build
          systems that compound.
        </p>
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/health-score">
              Run your health score
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/contact">Plan a strategy session</Link>
          </Button>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-foreground/60">
          <div className="flex items-center gap-2">
            <Workflow className="h-5 w-5 text-primary" />
            120+ automations shipped
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            18 industries served
          </div>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Avg. 26% retention lift
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 w-full max-w-6xl">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="flex flex-col rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
              <feature.icon className="h-8 w-8 text-primary" />
              <h3 className="mt-4 text-xl font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-foreground/70">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 flex w-full max-w-6xl flex-col gap-8 rounded-3xl border border-emerald-100 bg-white p-8 md:flex-row md:items-center md:justify-between md:p-12">
        <div className="max-w-xl space-y-4 text-left">
          <h2 className="text-3xl font-semibold">Assess your business health in minutes</h2>
          <p className="text-base text-foreground/70">
            The Ramply Health Score analyzes operations, automation, and customer intelligence across 16 industries. Receive a
            detailed score, recommended actions, and a ready-to-share PDF in under 10 minutes.
          </p>
          <ul className="space-y-2 text-sm text-foreground/70">
            <li>• Industry benchmarks and tailored recommendations</li>
            <li>• Automated currency detection and financial tools</li>
            <li>• Share results via WhatsApp, LinkedIn, email, or download as PDF</li>
          </ul>
          <Button asChild size="lg">
            <Link href="/health-score">Start the assessment</Link>
          </Button>
        </div>
        <div className="flex flex-col gap-4 rounded-2xl bg-primary/5 p-6 text-left text-sm text-foreground/80">
          <p className="font-semibold">What you get</p>
          <p>• Health score benchmark with category breakdown</p>
          <p>• Recommended automations, dashboards, and plays</p>
          <p>• Follow-up email with results and strategy call invitation</p>
        </div>
      </section>

      <section className="mx-auto mt-24 w-full max-w-6xl">
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <blockquote key={testimonial.name} className="rounded-3xl border border-emerald-100 bg-white p-8 text-left shadow-sm">
              <p className="text-lg text-foreground/80">“{testimonial.quote}”</p>
              <cite className="mt-4 block text-sm font-medium text-foreground/70">
                {testimonial.name} · {testimonial.role}
              </cite>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 w-full max-w-5xl">
        <h2 className="text-3xl font-semibold text-center">Frequently asked questions</h2>
        <div className="mt-8 space-y-6">
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-2xl border border-emerald-100 bg-white p-6 text-left">
              <h3 className="text-lg font-semibold">{faq.question}</h3>
              <p className="mt-2 text-sm text-foreground/70">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
