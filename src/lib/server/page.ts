import { redirect } from "next/navigation";
import { getCurrentUser, type User } from "./auth";

/** Pour les pages serveur : redirige vers la connexion si besoin. */
export async function pageUser(next: string): Promise<User> {
  const user = await getCurrentUser();
  if (!user) redirect(`/connexion?next=${encodeURIComponent(next)}`);
  return user;
}

export async function pageAdmin(): Promise<User> {
  const user = await pageUser("/admin");
  if (user.role !== "admin") redirect("/");
  return user;
}
