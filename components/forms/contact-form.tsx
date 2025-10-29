'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast, Toaster } from 'react-hot-toast';
import { Building2, Mail, MapPin, Phone } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

const formSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  company: z.string().min(2, 'Company is required'),
  message: z.string().min(10, 'Tell us a bit more so we can prepare')
});

type FormValues = z.infer<typeof formSchema>;

export function ContactForm() {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      message: ''
    }
  });
  const [loading, setLoading] = useState(false);

  const onSubmit = async (values: FormValues) => {
    setLoading(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
      });
      if (!response.ok) {
        throw new Error('Unable to submit form');
      }
      toast.success('Thanks! We will be in touch shortly.');
      form.reset();
    } catch (error) {
      toast.error('Something went wrong. Please email hello@ramplywork.com.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-start">
      <Toaster position="top-right" />
      <div>
        <h1 className="text-4xl font-semibold">Let’s design your next stage of growth</h1>
        <p className="mt-4 text-base text-foreground/70">
          Tell us about your goals, metrics, and bottlenecks. Numan Ashraf and the Ramply Work team will respond within two
          business days with next steps.
        </p>
        <div className="mt-8 space-y-4 rounded-3xl border border-emerald-100 bg-white p-6 text-sm text-foreground/70">
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-primary" />
            hello@ramplywork.com
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-primary" />
            +1 (647) 555-0198
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-primary" />
            Toronto & remote teams across North America
          </div>
          <div className="flex items-center gap-3">
            <Building2 className="h-5 w-5 text-primary" />
            Available for on-site intensives upon request
          </div>
        </div>
      </div>
      <form className="space-y-4 rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm" onSubmit={form.handleSubmit(onSubmit)}>
        <div>
          <label className="text-sm font-medium text-foreground" htmlFor="name">
            Your name
          </label>
          <Input id="name" placeholder="Jane Doe" {...form.register('name')} />
          {form.formState.errors.name && <p className="mt-1 text-xs text-red-500">{form.formState.errors.name.message}</p>}
        </div>
        <div>
          <label className="text-sm font-medium text-foreground" htmlFor="email">
            Email
          </label>
          <Input id="email" type="email" placeholder="you@company.com" {...form.register('email')} />
          {form.formState.errors.email && <p className="mt-1 text-xs text-red-500">{form.formState.errors.email.message}</p>}
        </div>
        <div>
          <label className="text-sm font-medium text-foreground" htmlFor="company">
            Company
          </label>
          <Input id="company" placeholder="Company name" {...form.register('company')} />
          {form.formState.errors.company && <p className="mt-1 text-xs text-red-500">{form.formState.errors.company.message}</p>}
        </div>
        <div>
          <label className="text-sm font-medium text-foreground" htmlFor="message">
            How can we help?
          </label>
          <Textarea id="message" rows={5} placeholder="Share key metrics, timelines, and what success looks like." {...form.register('message')} />
          {form.formState.errors.message && <p className="mt-1 text-xs text-red-500">{form.formState.errors.message.message}</p>}
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? 'Sending...' : 'Submit inquiry'}
        </Button>
      </form>
    </div>
  );
}
