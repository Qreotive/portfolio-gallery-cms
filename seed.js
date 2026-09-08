const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const defaultPhotos = [
  { title: "Ethereal Shapes", subtitle: "Sculpture Series", url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1000", order: 1 },
  { title: "Concrete Dreams", subtitle: "Architectural Forms", url: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=1000", order: 2 },
  { title: "Liquid Time", subtitle: "Motion Study", url: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&q=80&w=1000", order: 3 },
  { title: "Silent Echoes", subtitle: "Minimalist Geometry", url: "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?auto=format&fit=crop&q=80&w=1000", order: 4 },
  { title: "Woven Light", subtitle: "Textile Art", url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&q=80&w=1000", order: 5 },
  { title: "Urban Canvas", subtitle: "Street Perspectives", url: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&q=80&w=1000", order: 6 },
  { title: "Chromatic Scales", subtitle: "Color Theory", url: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&q=80&w=1000", order: 7 },
  { title: "Veiled Nature", subtitle: "Botanic Macro", url: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=1000", order: 8 },
  { title: "Metallic Whispers", subtitle: "Industrial Details", url: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1000", order: 9 },
  { title: "Lost Horizon", subtitle: "Abstract Landscapes", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000", order: 10 }
];

async function main() {
  await prisma.photo.deleteMany({});
  
  for (const photo of defaultPhotos) {
    await prisma.photo.create({ data: photo });
  }
  
  await prisma.siteSettings.upsert({
    where: { id: 'global' },
    update: {
      contactEmail: 'hello@example.com',
      heroText: 'YOUR NAME',
      aboutTitle: 'Art Director & Independent Creative',
      aboutText: 'A short bio goes here. Describe your background, your craft, and what drives your creative work.',
      footerTitle: "Let's work together.",
      footerText: 'Open for commissions and creative collaborations.',
      creditText: 'Crafted by',
      agencyName: 'Your Studio',
      agencyUrl: 'https://example.com',
      footerLinks: JSON.stringify([
        { label: "Instagram", url: "#" },
        { label: "LinkedIn", url: "#" }
      ])
    },
    create: {
      id: 'global',
      contactEmail: 'hello@example.com',
      heroText: 'YOUR NAME',
      aboutTitle: 'Art Director & Independent Creative',
      aboutText: 'A short bio goes here. Describe your background, your craft, and what drives your creative work.',
      footerTitle: "Let's work together.",
      footerText: 'Open for commissions and creative collaborations.',
      creditText: 'Crafted by',
      agencyName: 'Your Studio',
      agencyUrl: 'https://example.com',
      footerLinks: JSON.stringify([
        { label: "Instagram", url: "#" },
        { label: "LinkedIn", url: "#" }
      ])
    }
  });
  
  console.log("Seeding complete!");
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
