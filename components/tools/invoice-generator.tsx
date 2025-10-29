'use client';

import { useMemo, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  price: number;
}

const createItem = (): LineItem => ({ id: Math.random().toString(36).slice(2), description: '', quantity: 1, price: 0 });

export function InvoiceGenerator() {
  const [business, setBusiness] = useState('Ramply Work Client');
  const [dueDate, setDueDate] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [taxRate, setTaxRate] = useState(13);
  const [items, setItems] = useState<LineItem[]>([createItem()]);

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
    const tax = subtotal * (taxRate / 100);
    const total = subtotal + tax;
    return { subtotal, tax, total };
  }, [items, taxRate]);

  const updateItem = (id: string, patch: Partial<LineItem>) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const addItem = () => setItems((prev) => [...prev, createItem()]);
  const removeItem = (id: string) => setItems((prev) => prev.filter((item) => item.id !== id));

  return (
    <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Invoice generator</h2>
      <p className="mt-2 text-sm text-foreground/70">Create a quick invoice summary for clients or internal tracking.</p>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium">Bill to</label>
          <Input value={business} onChange={(event) => setBusiness(event.target.value)} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Due date</label>
          <Input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Currency</label>
          <select
            className="h-11 w-full rounded-lg border border-emerald-100 bg-white px-4 text-sm"
            value={currency}
            onChange={(event) => setCurrency(event.target.value)}
          >
            {['USD', 'CAD', 'EUR', 'GBP', 'INR', 'AUD', 'SGD', 'AED', 'SAR'].map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Tax rate (%)</label>
          <Input type="number" value={taxRate} onChange={(event) => setTaxRate(Number(event.target.value))} />
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {items.map((item, index) => (
          <div key={item.id} className="grid gap-3 md:grid-cols-[2fr_1fr_1fr_auto]">
            <Input
              placeholder={`Line item ${index + 1}`}
              value={item.description}
              onChange={(event) => updateItem(item.id, { description: event.target.value })}
            />
            <Input
              type="number"
              value={item.quantity}
              onChange={(event) => updateItem(item.id, { quantity: Number(event.target.value) })}
            />
            <Input
              type="number"
              value={item.price}
              onChange={(event) => updateItem(item.id, { price: Number(event.target.value) })}
            />
            <Button variant="outline" onClick={() => removeItem(item.id)} disabled={items.length === 1}>
              Remove
            </Button>
          </div>
        ))}
        <Button variant="outline" onClick={addItem}>
          Add line item
        </Button>
      </div>

      <div className="mt-6 rounded-2xl bg-primary/5 p-4 text-sm">
        <p className="font-semibold text-foreground">Summary</p>
        <div className="mt-2 space-y-1 text-foreground/70">
          <p>Subtotal: {formatCurrency(totals.subtotal, currency)}</p>
          <p>Tax: {formatCurrency(totals.tax, currency)}</p>
          <p className="font-semibold text-primary">Total: {formatCurrency(totals.total, currency)}</p>
        </div>
      </div>
    </div>
  );
}
