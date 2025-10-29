'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function BreakEvenCalculator() {
  const [fixedCosts, setFixedCosts] = useState(5000);
  const [variableCost, setVariableCost] = useState(12);
  const [price, setPrice] = useState(35);
  const [units, setUnits] = useState<number | null>(null);

  const calculate = () => {
    const contribution = price - variableCost;
    if (contribution <= 0) {
      setUnits(0);
      return;
    }
    const result = Math.ceil(fixedCosts / contribution);
    setUnits(result);
  };

  return (
    <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Break-even calculator</h2>
      <p className="mt-2 text-sm text-foreground/70">Understand how many units you need to sell to cover your fixed costs.</p>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <div className="space-y-2">
          <label className="text-sm font-medium">Fixed costs</label>
          <Input type="number" value={fixedCosts} onChange={(event) => setFixedCosts(Number(event.target.value))} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Variable cost per unit</label>
          <Input type="number" value={variableCost} onChange={(event) => setVariableCost(Number(event.target.value))} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Price per unit</label>
          <Input type="number" value={price} onChange={(event) => setPrice(Number(event.target.value))} />
        </div>
      </div>
      <Button className="mt-4" onClick={calculate}>
        Calculate break-even units
      </Button>
      {units !== null && (
        <p className="mt-4 text-sm font-medium text-primary">Break-even point: {units} units</p>
      )}
    </div>
  );
}
