"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { verifySessionCookie, hashPassword } from "@/lib/auth";

async function checkAuth() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;
  if (!token) throw new Error("Unauthorized");
  
  const payload = await verifySessionCookie(token);
  if (!payload) throw new Error("Unauthorized");
  
  return payload;
}

export async function getUsers() {
  await checkAuth();
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      email: true,
      createdAt: true,
    }
  });
  return users;
}

export async function createUser(data: any) {
  await checkAuth();
  
  try {
    const existing = await prisma.user.findUnique({
      where: { email: data.email }
    });
    
    if (existing) {
      return { success: false, error: "Email already exists." };
    }

    const hashedPassword = await hashPassword(data.password);

    await prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
      }
    });

    revalidatePath("/admin/users");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to create user." };
  }
}

export async function updateUser(id: string, data: any) {
  await checkAuth();
  
  try {
    const updateData: any = {
      email: data.email,
    };

    if (data.password && data.password.trim() !== "") {
      updateData.password = await hashPassword(data.password);
    }

    await prisma.user.update({
      where: { id },
      data: updateData
    });

    revalidatePath("/admin/users");
    return { success: true };
  } catch (error: any) {
    if (error.code === 'P2002') {
      return { success: false, error: "Email already exists." };
    }
    return { success: false, error: "Failed to update user." };
  }
}

export async function deleteUser(id: string) {
  const session = await checkAuth();
  
  try {
    // Prevent self-deletion if needed, or if it's the last user
    if (session.id === id) {
      return { success: false, error: "You cannot delete your own account while logged in." };
    }

    const userCount = await prisma.user.count();
    if (userCount <= 1) {
      return { success: false, error: "Cannot delete the last administrator." };
    }

    await prisma.user.delete({
      where: { id }
    });

    revalidatePath("/admin/users");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: "Failed to delete user." };
  }
}
