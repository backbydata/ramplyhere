'use client';

import { useEffect, useState } from 'react';
import { Calculator } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';

const currencyOptions = ['USD', 'EUR', 'GBP', 'INR', 'AUD', 'CAD', 'JPY', 'CNY', 'BRL', 'MXN', 'ZAR', 'SGD', 'AED', 'SAR'];

type FormState = {
  currentRevenue: number;
  monthlyGrowth: number;
  retentionRate: number;
  avgOrderValue: number;
  months: number;
  currency: string;
};

const defaultState: FormState = {
  currentRevenue: 45000,
  monthlyGrowth: 8,
  retentionRate: 72,
  avgOrderValue: 120,
  months: 12,
  currency: 'USD'
};

export function GrowthCalculator() {
  const [state, setState] = useState<FormState>(defaultState);
  const [projection, setProjection] = useState<number[]>([]);

  useEffect(() => {
    fetch('https://ipapi.co/json/')
      .then((res) => res.json())
      .then((data) => {
        const currencyCode = data?.currency;
        if (currencyCode && currencyOptions.includes(currencyCode)) {
          setState((prev) => ({ ...prev, currency: currencyCode }));
        }
      })
      .catch(() => {});
  }, []);

  const calculate = () => {
    const { currentRevenue, monthlyGrowth, retentionRate, months } = state;
    const growthRate = monthlyGrowth / 100;
    const retention = retentionRate / 100;
    const results: number[] = [];
    let revenue = currentRevenue;
    for (let month = 1; month <= months; month += 1) {
      revenue = revenue * (1 + growthRate) * (0.7 + retention * 0.3);
      results.push(revenue);
    }
    setProjection(results);
  };

  const totalProjected = projection[projection.length - 1] ?? state.currentRevenue;

  return (
    <div className="rounded-3xl border border-emerald-100 bg-white p-8 shadow-sm">
      <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <Calculator className="h-8 w-8 text-primary" />
          <h1 className="mt-3 text-3xl font-semibold">Growth projection calculator</h1>
          <p className="mt-2 text-sm text-foreground/70">
            Model growth using your current revenue, target monthly growth, retention, and average order value. Tailor numbers to
            your currency for fast scenario planning.
          </p>
        </div>
        <select
          className="h-11 rounded-lg border border-emerald-100 bg-white px-4 text-sm"
          value={state.currency}
          onChange={(event) => setState((prev) => ({ ...prev, currency: event.target.value }))}
        >
          {currencyOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium">Current monthly revenue</label>
          <Input
            type="number"
            value={state.currentRevenue}
            onChange={(event) => setState((prev) => ({ ...prev, currentRevenue: Number(event.target.value) }))}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Target monthly growth %</label>
          <Input
            type="number"
            value={state.monthlyGrowth}
            onChange={(event) => setState((prev) => ({ ...prev, monthlyGrowth: Number(event.target.value) }))}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Retention rate %</label>
          <Input
            type="number"
            value={state.retentionRate}
            onChange={(event) => setState((prev) => ({ ...prev, retentionRate: Number(event.target.value) }))}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Average order value</label>
          <Input
            type="number"
            value={state.avgOrderValue}
            onChange={(event) => setState((prev) => ({ ...prev, avgOrderValue: Number(event.target.value) }))}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Projection length (months)</label>
          <Input
            type="number"
            value={state.months}
            onChange={(event) => setState((prev) => ({ ...prev, months: Number(event.target.value) }))}
          />
        </div>
      </div>

      <Button className="mt-6" onClick={calculate}>
        Calculate growth
      </Button>

      {projection.length > 0 && (
        <div className="mt-8 space-y-4 rounded-3xl bg-primary/10 p-6">
          <h2 className="text-lg font-semibold">Projected revenue</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {projection.map((value, index) => (
              <div key={index} className="rounded-2xl border border-emerald-100 bg-white p-4 text-sm">
                <p className="font-semibold">Month {index + 1}</p>
                <p className="mt-1 text-foreground/70">{formatCurrency(Math.round(value), state.currency)}</p>
              </div>
            ))}
          </div>
          <p className="text-sm font-medium text-primary">
            {state.months}-month outlook: {formatCurrency(Math.round(totalProjected), state.currency)}
          </p>
        </div>
      )}
    </div>
  );
}
