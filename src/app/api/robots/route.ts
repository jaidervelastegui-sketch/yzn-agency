import { NextResponse } from 'next/server';
import { siteUrl } from '../../../lib/site';

export async function GET() {
  const robots = `User-agent: *
Allow: /

# Disallow private/admin routes
Disallow: /api/
Disallow: /static/

# Sitemap
Sitemap: ${siteUrl}/sitemap.xml

# Host
Host: ${new URL(siteUrl).hostname}`;

  return new NextResponse(robots, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}