import type { Metadata } from 'next'
import ActivitiesSection from '@/components/home/ActivitiesSection'

export const metadata: Metadata = {
  title: 'Activities & Experiences | The Purple Mango Resort Lonavala',
  description:
    'Discover signature activities and upcoming experiences at The Purple Mango Resort in Karla, Lonavala: Infinity pool, mountain trails, weddings, open terrace dining, wellness pavilion, and recreation.',
  alternates: {
    canonical: '/activities',
  },
}

export default function ActivitiesPage() {
  return (
    <>
      <h1 className="sr-only">
        Activities &amp; Experiences at The Purple Mango Resort Lonavala
      </h1>

      {/* Main Activities Section */}
      <ActivitiesSection />
    </>
  )
}
