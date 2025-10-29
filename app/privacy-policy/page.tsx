import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Ramply Work',
  description: 'Understand how Ramply Work collects and protects your data across the Ramply Connect ecosystem.'
};

const sections = [
  {
    title: '1. Overview',
    content:
      'Ramply Work collects the minimum customer and visitor information needed to deliver automation, analytics, and engagement services. This policy outlines what we collect, how we use it, and how we keep it secure.'
  },
  {
    title: '2. Data we collect',
    content:
      'We capture contact details, account configuration data, usage analytics, and communications that help us deliver the Ramply Connect ecosystem. For health assessments we capture business inputs and results for follow-up conversations.'
  },
  {
    title: '3. How we use data',
    content:
      'Data powers onboarding, implementation, customer support, and ongoing product improvements. We do not sell your data. We may share limited data with trusted partners for email delivery, analytics, and payment processing.'
  },
  {
    title: '4. Security & retention',
    content:
      'We implement administrative, technical, and physical safeguards. Customer data is retained based on contractual requirements and deleted when no longer needed.'
  },
  {
    title: '5. Your rights',
    content:
      'Email hello@ramplywork.com to access, correct, or delete your information. We respond to requests within 30 days.'
  }
];

export default function PrivacyPolicyPage() {
  return (
    <div className="px-4 py-16 md:px-6">
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <h1 className="text-4xl font-semibold">Privacy Policy</h1>
        <p className="text-sm text-foreground/70">Last updated: July 2024</p>
        {sections.map((section) => (
          <section key={section.title} className="space-y-2">
            <h2 className="text-2xl font-semibold">{section.title}</h2>
            <p className="text-sm text-foreground/70 leading-relaxed">{section.content}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
