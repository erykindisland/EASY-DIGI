import { MetadataRoute } from 'next';

export const runtime = 'edge';

export default function sitemap(): MetadataRoute.Sitemap {
  const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN 
    ? `https://${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`
    : 'http://localhost:3000';

  return [
    {
      url: rootDomain,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    // Jika Anda membuat page statis khusus, Anda dapat menambahkannya di sini
    {
      url: `${rootDomain}/about`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ];
}
