import type { Metadata } from 'next'
import GallerySection from '@/components/home/GallerySection'

export const metadata: Metadata = {
  title: 'Visual Gallery | The Purple Mango Resort Lonavala',
  description:
    'Explore the visual story of The Purple Mango resort in Karla, Lonavala. Browse our mountain suites, infinity pool, terrace dining, and scenic surroundings.',
  alternates: {
    canonical: '/gallery',
  },
}

export default function GalleryPage() {
  return (
    <>
      <h1 className="sr-only">
        Visual Gallery — The Purple Mango Resort Lonavala
      </h1>

      {/* Gallery Main Section */}
      <GallerySection showHeader={false} />
    </>
  )
}
