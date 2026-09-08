export const dynamic = 'force-dynamic';

import Gallery3D from "@/components/Gallery3D";
import Footer from "@/components/Footer";
import prisma from "@/lib/prisma";

const FALLBACK_PHOTOS = [
  { id: "1", title: "Ethereal Shapes", subtitle: "Sculpture Series", url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1000", order: 1 },
  { id: "2", title: "Concrete Dreams", subtitle: "Architectural Forms", url: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=1000", order: 2 },
  { id: "3", title: "Liquid Time", subtitle: "Motion Study", url: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&q=80&w=1000", order: 3 },
  { id: "4", title: "Silent Echoes", subtitle: "Minimalist Geometry", url: "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?auto=format&fit=crop&q=80&w=1000", order: 4 },
  { id: "5", title: "Woven Light", subtitle: "Textile Art", url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&q=80&w=1000", order: 5 }
];

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ photo?: string }>;
}) {
  const params = await searchParams;
  const photoId = params.photo || null;

  let photos: any[] = [];
  let settings: any = null;

  try {
    const [dbPhotos, dbSettings] = await Promise.all([
      prisma.photo.findMany({ orderBy: { order: 'asc' } }),
      prisma.siteSettings.findUnique({ where: { id: 'global' } })
    ]);
    photos = dbPhotos;
    settings = dbSettings;
  } catch (error) {
    console.error("Database connection error in Home page:", error);
  }

  const activePhotos = photos.length > 0 ? photos : FALLBACK_PHOTOS;

  const safeSettings = settings || {
    heroText: 'YOUR NAME',
    aboutTitle: 'Art Director & Independent Creative',
    aboutText: 'A short bio goes here. Describe your background, your craft, and what drives your creative work.',
    footerTitle: "Let's work together.",
    footerText: 'Open for commissions and creative collaborations.',
    creditText: 'Crafted by',
    agencyName: 'Your Studio',
    agencyUrl: 'https://example.com',
    contactEmail: 'hello@example.com',
    footerLinks: '[{"label":"Instagram","url":"#"},{"label":"LinkedIn","url":"#"}]'
  };

  let parsedFooterLinks: any[] = [];
  try {
    parsedFooterLinks = JSON.parse(safeSettings.footerLinks || '[]');
  } catch {
    parsedFooterLinks = [];
  }
  
  // Transform DB photos to frontend format
  const formattedPhotos = activePhotos.map((p, i) => ({
    ...p,
    src: p.url,
    text: p.title,
    position: i % 2 === 0 ? "left" : "right",
    depth: (i + 1) * 1000
  }));

  return (
    <main>
      <Gallery3D 
        initialPhotos={formattedPhotos} 
        siteTitle={safeSettings.heroText} 
        aboutTitle={safeSettings.aboutTitle}
        aboutText={safeSettings.aboutText}
        initialPhotoId={photoId as string | null}
      />
      <Footer 
        footerLinks={parsedFooterLinks} 
        footerTitle={safeSettings.footerTitle}
        footerText={safeSettings.footerText}
        contactEmail={safeSettings.contactEmail}
        creditText={safeSettings.creditText}
        agencyName={safeSettings.agencyName}
        agencyUrl={safeSettings.agencyUrl}
      />
    </main>
  );
}
