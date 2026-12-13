"use server";

import { redirect } from "next/navigation";
import { createClient } from "../lib/supabase/server";

export async function logOut(): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error(`Could not log out: ${error.message}`);
  }

  redirect("/login");
}
