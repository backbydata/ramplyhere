import type { NextRequest } from 'next/server';

export function GET(request: NextRequest) {
  const host = request.headers.get('host') ?? 'www.ramplywork.com';
  const baseUrl = `https://${host}`;
  const content = `User-agent: *
Allow: /
Sitemap: ${baseUrl}/sitemap.xml`;
  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain'
    }
  });
}
