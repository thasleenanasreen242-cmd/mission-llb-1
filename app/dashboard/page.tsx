import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LearningHub from "./learning-hub";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/login");
  const name = user.user_metadata?.full_name || user.email?.split("@")[0] || "Scholar";

  async function signOut() {
    "use server";
    const client = await createClient();
    await client.auth.signOut();
    redirect("/login");
  }

  return <LearningHub name={name} email={user.email || ""} onSignOut={signOut} />;
}
