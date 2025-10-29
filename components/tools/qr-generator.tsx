'use client';

import { useMemo, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function QrGenerator() {
  const [value, setValue] = useState('https://www.ramplywork.com');
  const [size, setSize] = useState(220);
  const src = useMemo(() => {
    const url = new URL('https://api.qrserver.com/v1/create-qr-code/');
    url.searchParams.set('size', `${size}x${size}`);
    url.searchParams.set('data', value);
    url.searchParams.set('margin', '10');
    return url.toString();
  }, [size, value]);

  return (
    <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">QR code generator</h2>
      <p className="mt-2 text-sm text-foreground/70">Generate QR codes for menus, check-ins, feedback forms, or promotions.</p>
      <div className="mt-4 grid gap-3 md:grid-cols-[2fr_1fr]">
        <div className="space-y-2">
          <label className="text-sm font-medium">URL or text</label>
          <Input value={value} onChange={(event) => setValue(event.target.value)} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Size (px)</label>
          <Input type="number" value={size} onChange={(event) => setSize(Number(event.target.value))} />
        </div>
      </div>
      <div className="mt-6 flex flex-col items-center gap-3">
        <img src={src} alt="Generated QR code" className="rounded-xl border border-emerald-100 bg-white p-3" />
        <Button asChild variant="outline">
          <a href={src} download="ramply-qr-code.png">
            Download QR code
          </a>
        </Button>
      </div>
    </div>
  );
}
