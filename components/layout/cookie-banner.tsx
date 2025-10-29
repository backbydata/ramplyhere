'use client';

import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { Button } from '@/components/ui/button';

const COOKIE_KEY = 'ramply-cookie-consent';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = Cookies.get(COOKIE_KEY);
    if (!consent) {
      const timeout = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timeout);
    }
  }, []);

  const handleAccept = () => {
    Cookies.set(COOKIE_KEY, 'true', { expires: 180 });
    setVisible(false);
  };

  const handleDecline = () => {
    Cookies.set(COOKIE_KEY, 'false', { expires: 30 });
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-5 left-1/2 z-50 w-[94%] max-w-3xl -translate-x-1/2 rounded-2xl border border-emerald-100 bg-white p-5 shadow-xl">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
        <div>
          <p className="text-sm font-semibold text-foreground">We respect your privacy</p>
          <p className="mt-1 text-sm text-foreground/70">
            We use cookies to personalize experiences, analyze traffic, and improve our site. You can update your preferences at
            any time.
          </p>
        </div>
        <div className="flex flex-col gap-2 md:w-60">
          <Button onClick={handleAccept}>Accept all</Button>
          <Button onClick={handleDecline} variant="outline">
            Decline
          </Button>
        </div>
      </div>
    </div>
  );
}
