export const dynamic = 'force-dynamic';
import prisma from "@/lib/prisma";
import PhotosClient from "./PhotosClient";

export default async function AdminPhotosPage() {
  let photos: any[] = [];
  try {
    photos = await prisma.photo.findMany({
      orderBy: { order: 'asc' }
    });
  } catch (error) {
    console.error("Photos page DB fetch error:", error);
  }

  return (
    <div>
      <PhotosClient initialPhotos={photos} />
    </div>
  );
}
