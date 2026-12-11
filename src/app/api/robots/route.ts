import { NextResponse } from 'next/server';

export async function GET() {
  const baseUrl = 'https://yzn-agency.vercel.app';
  
  const robots = `User-agent: *
Allow: /

# Disallow private/admin routes
Disallow: /api/
Disallow: /static/

# Sitemap
Sitemap: ${baseUrl}/sitemap.xml

# Host
Host: yzn-agency.vercel.app`;

  return new NextResponse(robots, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}