import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://dmv-river-intelligence-network.vercel.app',
      lastModified: new Date(),
    },
  ];
}