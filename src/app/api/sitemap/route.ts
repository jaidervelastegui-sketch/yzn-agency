import { NextResponse } from 'next/server';

export async function GET() {
  const baseUrl = 'https://yzn-agency.vercel.app';
  
  // Static routes that should be indexed
  const staticRoutes = [
    '',
    '/servicios',
    '/portfolio',
    // '/contacto' - anchor link, not a separate page
  ];
  
  // Portfolio detail routes - only accredited projects
  // Since accreditedProjects is empty, no detail routes for now
  const portfolioRoutes: string[] = [];
  
  const allRoutes = [...staticRoutes, ...portfolioRoutes];
  
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  ${allRoutes.map(route => `
  <url>
    <loc>${baseUrl}${route}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${route === '' ? '1.0' : '0.8'}</priority>
    <xhtml:link rel="alternate" hreflang="es" href="${baseUrl}${route}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${route}" />
  </url>`).join('')}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}