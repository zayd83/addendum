import type { MetadataRoute } from 'next'
import { products } from '@/lib/products'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    ...products.map((p) => ({ url: `${site.url}/producten/${p.slug}`, priority: 0.7 })),
  ]
}
