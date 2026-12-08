import { cookies } from "next/headers";
import { verifySessionCookie } from "@/lib/session";

export async function requireAuth() {
  const token = (await cookies()).get("admin_token")?.value;
  const payload = token ? await verifySessionCookie(token) : null;
  if (!payload) throw new Error("Unauthorized");
  return payload;
}
