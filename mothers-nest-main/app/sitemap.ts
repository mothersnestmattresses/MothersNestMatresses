import type { MetadataRoute } from 'next'
import { pages } from '@/lib/content'

const base = 'https://mothersnestmattresses.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ['', ...Object.keys(pages)]
  return fixed.map((path) => ({
    url: `${base}/${path}`,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path === 'contact' || path === 'mattresses' || path === 'sofas-furniture' ? 0.8 : 0.65,
  }))
}
