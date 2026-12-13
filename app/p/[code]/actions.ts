"use server";

import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "../../../lib/supabase/server";

const voterCookieName = "voter_id";
const voterCookieMaxAge = 60 * 60 * 24 * 365;
const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function vote(code: string, formData: FormData): Promise<void> {
  const pollPath = `/p/${encodeURIComponent(code)}`;
  if (!/^[0-9a-f]{6}$/i.test(code)) {
    redirect(pollPath);
  }

  const rawOptionId = formData.get("option_id");
  if (typeof rawOptionId !== "string" || !/^[1-9]\d*$/.test(rawOptionId)) {
    redirect(`${pollPath}?notice=invalid-option`);
  }

  const cookieStore = await cookies();
  let voterId = cookieStore.get(voterCookieName)?.value;

  if (!voterId || !uuidPattern.test(voterId)) {
    voterId = randomUUID();
    cookieStore.set(voterCookieName, voterId, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: voterCookieMaxAge,
      path: "/",
    });
  }

  const supabase = await createClient();
  const { data: poll, error: pollError } = await supabase
    .from("polls")
    .select("id, is_open")
    .eq("code", code)
    .maybeSingle();

  if (pollError) {
    throw new Error(`Could not load the poll: ${pollError.message}`);
  }

  if (!poll) {
    redirect(pollPath);
  }

  if (!poll.is_open) {
    redirect(`${pollPath}?notice=closed`);
  }

  const { data: option, error: optionError } = await supabase
    .from("options")
    .select("id")
    .eq("id", rawOptionId)
    .eq("poll_id", poll.id)
    .maybeSingle();

  if (optionError) {
    throw new Error(`Could not verify the poll option: ${optionError.message}`);
  }

  if (!option) {
    redirect(`${pollPath}?notice=invalid-option`);
  }

  const { error: voteError } = await supabase.from("votes").insert({
    poll_id: poll.id,
    option_id: option.id,
    voter_id: voterId,
  });

  if (voteError?.code === "23505") {
    redirect(`${pollPath}?notice=already-voted`);
  }

  if (voteError?.code === "42501") {
    redirect(`${pollPath}?notice=closed`);
  }

  if (voteError) {
    throw new Error(`Could not record your vote: ${voteError.message}`);
  }

  revalidatePath(pollPath);
  redirect(`${pollPath}?voted=1`);
}
