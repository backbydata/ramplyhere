import Link from 'next/link';
import { Facebook, Linkedin, Twitter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const footerLinks = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Services', href: '/services' },
      { label: 'Solutions', href: '/solutions' },
      { label: 'Contact', href: '/contact' }
    ]
  },
  {
    title: 'Products',
    links: [
      { label: 'Ramply Sense', href: '/products#sense' },
      { label: 'Ramply Insight', href: '/products#insight' },
      { label: 'Ramply Engage', href: '/products#engage' },
      { label: 'Health Score', href: '/health-score' }
    ]
  },
  {
    title: 'Resources',
    links: [
      { label: 'Growth Calculator', href: '/growth-calculator' },
      { label: 'Free Tools', href: '/free-tools' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Service', href: '/terms' }
    ]
  }
];

export function Footer() {
  return (
    <footer className="border-t border-emerald-100 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:gap-16">
          <div className="md:w-1/3">
            <div className="flex items-center gap-3 text-lg font-semibold text-primary">
              <span className="rounded-full bg-primary/10 p-2 text-sm font-bold uppercase tracking-wide text-primary">RW</span>
              Ramply Work
            </div>
            <p className="mt-4 max-w-sm text-sm text-foreground/70">
              Ramply Work delivers automation, analytics, and engagement solutions that help founders grow with clarity and
              confidence. We partner closely with teams to build systems that scale.
            </p>
            <div className="mt-4 flex items-center gap-3 text-foreground/60">
              <Link aria-label="LinkedIn" href="https://www.linkedin.com" className="hover:text-primary">
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link aria-label="Twitter" href="https://www.twitter.com" className="hover:text-primary">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link aria-label="Facebook" href="https://www.facebook.com" className="hover:text-primary">
                <Facebook className="h-5 w-5" />
              </Link>
            </div>
          </div>
          <div className="flex flex-1 flex-wrap gap-10 text-sm">
            {footerLinks.map((section) => (
              <div key={section.title} className="min-w-[150px]">
                <h3 className="text-sm font-semibold text-foreground">{section.title}</h3>
                <ul className="mt-3 space-y-2 text-foreground/70">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link className="hover:text-primary" href={link.href}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="w-full max-w-sm space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Stay in the loop</h3>
            <p className="text-sm text-foreground/70">
              Actionable automation insights, straight from founder Numan Ashraf. One email per month.
            </p>
            <form className="flex flex-col gap-3" onSubmit={(event) => event.preventDefault()}>
              <Input placeholder="Enter your email" type="email" required aria-label="Newsletter email" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-emerald-100 pt-6 text-xs text-foreground/60 md:flex-row">
          <p>© {new Date().getFullYear()} Ramply Work. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy-policy" className="hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-primary">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-primary">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
