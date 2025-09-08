import React from 'react'
import type { Metadata } from 'next'

type SeoHeadProps = {
  title?: string
  description?: string
}

export function buildMetadata({ title, description }: SeoHeadProps): Metadata {
  const siteName = 'Corporate Site'
  const baseTitle = title ? `${title} | ${siteName}` : siteName
  const baseDescription = description || 'A corporate website with localized routes'
  const imageUrl = '/images/og-image.jpg'

  return {
    title: baseTitle,
    description: baseDescription,
    openGraph: {
      title: baseTitle,
      description: baseDescription,
      images: [{ url: imageUrl, width: 1200, height: 630 }],
      siteName,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: baseTitle,
      description: baseDescription,
      images: [imageUrl],
    },
  }
}

export default function SeoHead() {
  return null
}
