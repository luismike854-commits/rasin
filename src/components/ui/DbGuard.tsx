import { databaseConfigured } from "@/lib/server/db";

export function DbMissing({ message }: { message: string }) {
  return <div className="container-r py-24"><div className="card p-8 text-center text-creme/80">{message}</div></div>;
}
export { databaseConfigured };
