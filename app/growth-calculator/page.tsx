import type { Metadata } from 'next';
import { GrowthCalculator } from '@/components/tools/growth-calculator';

export const metadata: Metadata = {
  title: 'Growth Calculator | Ramply Work',
  description: 'Project revenue growth scenarios using conversion, retention, and average order value inputs.'
};

export default function GrowthCalculatorPage() {
  return (
    <div className="px-4 py-16 md:px-6">
      <div className="mx-auto w-full max-w-4xl">
        <GrowthCalculator />
      </div>
    </div>
  );
}
