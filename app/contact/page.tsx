import type { Metadata } from 'next';
import { ContactForm } from '@/components/forms/contact-form';

export const metadata: Metadata = {
  title: 'Contact Ramply Work',
  description: 'Share your goals and we will design an automation roadmap tailored to your growth priorities.'
};

export default function ContactPage() {
  return (
    <div className="px-4 py-16 md:px-6">
      <ContactForm />
    </div>
  );
}
