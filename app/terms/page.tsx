import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service | Ramply Work',
  description: 'Review the terms that govern Ramply Work services, tools, and digital properties.'
};

const clauses = [
  {
    title: '1. Services',
    content:
      'Ramply Work provides automation consulting, implementation, analytics, and engagement services through the Ramply Connect ecosystem. Engagements are guided by mutually agreed statements of work.'
  },
  {
    title: '2. Responsibilities',
    content:
      'We deliver services with professional care. Clients provide timely access to systems, stakeholders, and data needed to complete the engagement.'
  },
  {
    title: '3. Payment',
    content:
      'Fees are invoiced according to the statement of work. Late payments may pause services. All fees are exclusive of applicable taxes.'
  },
  {
    title: '4. Confidentiality',
    content:
      'Both parties agree to protect confidential information and use it solely for the purposes of the engagement.'
  },
  {
    title: '5. Limitation of liability',
    content:
      'Ramply Work is not liable for indirect, incidental, or consequential damages arising from the services.'
  },
  {
    title: '6. Contact',
    content:
      'Questions about these terms? Email hello@ramplywork.com.'
  }
];

export default function TermsPage() {
  return (
    <div className="px-4 py-16 md:px-6">
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <h1 className="text-4xl font-semibold">Terms of Service</h1>
        <p className="text-sm text-foreground/70">Last updated: July 2024</p>
        {clauses.map((clause) => (
          <section key={clause.title} className="space-y-2">
            <h2 className="text-2xl font-semibold">{clause.title}</h2>
            <p className="text-sm text-foreground/70 leading-relaxed">{clause.content}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
