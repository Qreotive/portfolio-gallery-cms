import { getUsers } from "@/app/actions/users";
import UsersClient from "./UsersClient";

export const dynamic = "force-dynamic";

export default async function UsersPage() {
  let users: any[] = [];
  try {
    users = await getUsers();
  } catch (error) {
    console.error("Users page DB fetch error:", error);
  }
  
  return <UsersClient initialUsers={users} />;
}
