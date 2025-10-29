import type { Metadata } from 'next';
import { BreakEvenCalculator } from '@/components/tools/break-even';
import { ProfitMarginCalculator } from '@/components/tools/profit-margin';
import { QrGenerator } from '@/components/tools/qr-generator';
import { InvoiceGenerator } from '@/components/tools/invoice-generator';

export const metadata: Metadata = {
  title: 'Free Business Tools | Ramply Work',
  description: 'Use free calculators and utilities from Ramply Work: break-even, profit margin, QR generator, and invoice builder.'
};

export default function FreeToolsPage() {
  return (
    <div className="px-4 py-16 md:px-6">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <h1 className="text-4xl font-semibold">Free tools for operators</h1>
        <p className="mt-4 text-base text-foreground/70">
          These utilities help you make quick decisions and deliver better customer experiences. Each tool uses the same Ramply
          Connect principles: clarity, automation, and action.
        </p>
      </div>

      <div className="mx-auto mt-12 grid w-full max-w-6xl gap-8">
        <BreakEvenCalculator />
        <ProfitMarginCalculator />
        <QrGenerator />
        <InvoiceGenerator />
      </div>
    </div>
  );
}
