import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)',
  ],
};

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  
  // Dapatkan hostname, misal "demo.localhost:3000" atau "promo.webanda.com"
  const hostname = req.headers.get('host') || 'localhost:3000';
  
  // Definisikan root domain dari enviroment variable (default localhost:3000 untuk local dev)
  const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'localhost:3000';

  // Jika yang diakses BUKAN root domain (berarti subdomain)
  if (hostname !== rootDomain) {
    // Ekstrak nama subdomain. Contoh: 'promo.webanda.com' menjadi 'promo'
    const subdomain = hostname.replace(`.${rootDomain}`, '');

    // Cegah loop jika URL sudah mengandung /sites/
    if (!url.pathname.startsWith(`/sites/`)) {
      // Tulis ulang (rewrite) root URL (/...) menjadi /sites/[subdomain]/(...)
      url.pathname = `/sites/${subdomain}${url.pathname}`;
      return NextResponse.rewrite(url);
    }
  }

  // Biarkan route berjalan normal jika mengakses root domain
  return NextResponse.next();
}
