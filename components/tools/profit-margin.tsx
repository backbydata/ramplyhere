'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function ProfitMarginCalculator() {
  const [revenue, setRevenue] = useState(15000);
  const [costs, setCosts] = useState(9200);
  const [margin, setMargin] = useState<number | null>(null);

  const calculate = () => {
    if (revenue <= 0) {
      setMargin(0);
      return;
    }
    const profit = revenue - costs;
    const marginValue = (profit / revenue) * 100;
    setMargin(Number.isFinite(marginValue) ? Math.round(marginValue * 10) / 10 : 0);
  };

  return (
    <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Profit margin calculator</h2>
      <p className="mt-2 text-sm text-foreground/70">See your gross margin percentage based on revenue and cost inputs.</p>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium">Revenue</label>
          <Input type="number" value={revenue} onChange={(event) => setRevenue(Number(event.target.value))} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Cost of goods / services</label>
          <Input type="number" value={costs} onChange={(event) => setCosts(Number(event.target.value))} />
        </div>
      </div>
      <Button className="mt-4" onClick={calculate}>
        Calculate margin
      </Button>
      {margin !== null && (
        <p className="mt-4 text-sm font-medium text-primary">Gross margin: {margin.toFixed(1)}%</p>
      )}
    </div>
  );
}
