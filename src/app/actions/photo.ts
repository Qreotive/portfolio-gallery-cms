"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { requireAuth } from "@/lib/require-auth";

export async function getPhotos() {
  return await prisma.photo.findMany({
    orderBy: { order: "asc" }
  });
}

export async function createPhoto(data: { title: string; subtitle: string; url: string; order: number }) {
  await requireAuth();
  await prisma.photo.create({ data });
  revalidatePath("/", "layout");
  revalidatePath("/admin/photos", "layout");
  revalidatePath("/admin", "layout");
}

export async function updatePhoto(id: string, data: { title?: string; subtitle?: string; url?: string; order?: number }) {
  await requireAuth();
  await prisma.photo.update({
    where: { id },
    data
  });
  revalidatePath("/", "layout");
  revalidatePath("/admin/photos", "layout");
  revalidatePath("/admin", "layout");
}

export async function deletePhoto(id: string) {
  await requireAuth();
  await prisma.photo.delete({ where: { id } });
  revalidatePath("/", "layout");
  revalidatePath("/admin/photos", "layout");
  revalidatePath("/admin", "layout");
}

export async function reorderPhotos(updates: { id: string; order: number }[]) {
  await requireAuth();
  await prisma.$transaction(
    updates.map(update => 
      prisma.photo.update({
        where: { id: update.id },
        data: { order: update.order }
      })
    )
  );
  revalidatePath("/", "layout");
  revalidatePath("/admin/photos", "layout");
  revalidatePath("/admin", "layout");
}
