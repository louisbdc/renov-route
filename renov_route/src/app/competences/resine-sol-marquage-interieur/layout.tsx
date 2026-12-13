import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Résine de sol industriel à Lyon : époxy et marquage' },
  description:
    "Résine époxy de sol industriel à Lyon : entrepôts, ateliers, garages. Chape de 2 à 8 mm, praticable en 24 h, antidérapant R11 à R13. Devis gratuit.",
  alternates: {
    canonical: 'https://renov-route.com/competences/resine-sol-marquage-interieur/',
  },
  openGraph: {
    title: 'Résine de sol industriel à Lyon : époxy et marquage',
    description:
      "Application résine époxy et peinture de sol à Lyon : entrepôts, garages, ateliers. Revêtement antidérapant, résistant aux charges lourdes. Devis gratuit.",
    url: 'https://renov-route.com/competences/resine-sol-marquage-interieur/',
    images: [{ url: 'https://renov-route.com/assets/images/og-image.jpg', width: 1200, height: 630, alt: 'Rénov\'Route - Expert Marquage Routier' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Résine de sol industriel à Lyon : époxy et marquage',
    description: "Application résine époxy à Lyon : entrepôts, garages, ateliers. Revêtement antidérapant et durable. Devis gratuit.",
  },
};

export default function ResineSolMarquageInterieurLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}


