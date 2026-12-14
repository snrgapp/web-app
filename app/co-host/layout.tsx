import type { Metadata } from 'next'
import { absoluteUrl } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Sé co-host de Synergy',
  description:
    'Buscamos personas que conecten founders y makers en su ciudad. Postúlate para ser co-host de Synergy.',
  alternates: { canonical: absoluteUrl('/co-host') },
  openGraph: {
    title: 'Sé co-host de Synergy',
    description:
      'Buscamos personas que conecten founders y makers en su ciudad. Postúlate para ser co-host.',
    url: absoluteUrl('/co-host'),
  },
}

export default function CoHostLayout({ children }: { children: React.ReactNode }) {
  return children
}
