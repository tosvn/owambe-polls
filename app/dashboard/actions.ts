"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../lib/supabase/server";

export type PollActionState = {
  message: string;
  isError: boolean;
};

function getPollInput(formData: FormData):
  | { question: string; options: string[] }
  | { error: string } {
  const rawQuestion = formData.get("question");

  if (typeof rawQuestion !== "string") {
    return { error: "Enter a question for your poll." };
  }

  const question = rawQuestion.trim();
  const questionLength = [...question].length;

  if (questionLength < 1 || questionLength > 120) {
    return { error: "Your question must be between 1 and 120 characters." };
  }

  const rawOptions = formData.getAll("options");
  const options: string[] = [];
  for (const option of rawOptions) {
    if (typeof option !== "string") {
      return { error: "Each poll option must be text." };
    }

    const trimmedOption = option.trim();
    if (trimmedOption.length > 0) {
      options.push(trimmedOption);
    }
  }

  if (options.length < 2 || options.length > 6) {
    return { error: "Add between 2 and 6 options." };
  }

  if (options.some((option) => [...option].length > 60)) {
    return { error: "Each option must be 60 characters or fewer." };
  }

  const normalizedOptions = options.map((option) => option.toLowerCase());
  if (new Set(normalizedOptions).size !== options.length) {
    return { error: "Poll options must be different, ignoring letter case." };
  }

  return { question, options };
}

export async function createPoll(
  _previousState: PollActionState,
  formData: FormData,
): Promise<PollActionState> {
  const input = getPollInput(formData);
  if ("error" in input) {
    return { message: input.error, isError: true };
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) {
    throw new Error(`Could not verify your login: ${authError.message}`);
  }

  if (!user) {
    return { message: "Please log in to create a poll.", isError: true };
  }

  const { data: poll, error: pollError } = await supabase
    .from("polls")
    .insert({ question: input.question })
    .select("id, code")
    .single();

  if (pollError) {
    return {
      message: `Could not create poll: ${pollError.message}`,
      isError: true,
    };
  }

  const { error: optionsError } = await supabase.from("options").insert(
    input.options.map((label, position) => ({
      poll_id: poll.id,
      label,
      position,
    })),
  );

  if (optionsError) {
    const { error: cleanupError } = await supabase
      .from("polls")
      .delete()
      .eq("id", poll.id);

    if (cleanupError) {
      return {
        message:
          `Could not save poll options: ${optionsError.message}. ` +
          `The incomplete poll could not be removed: ${cleanupError.message}`,
        isError: true,
      };
    }

    return {
      message: `Could not save poll options: ${optionsError.message}. The incomplete poll was removed.`,
      isError: true,
    };
  }

  revalidatePath("/dashboard");
  return { message: "Poll created", isError: false };
}

export async function setPollOpen(
  pollId: number,
  isOpen: boolean,
  _previousState: PollActionState,
  _formData: FormData,
): Promise<PollActionState> {
  void _previousState;
  void _formData;

  if (!Number.isSafeInteger(pollId) || pollId < 1 || typeof isOpen !== "boolean") {
    return { message: "Invalid poll update.", isError: true };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("polls")
    .update({ is_open: isOpen })
    .eq("id", pollId)
    .select("id");

  if (error) {
    return {
      message: `Could not update the poll: ${error.message}`,
      isError: true,
    };
  }

  if (!data || data.length === 0) {
    return {
      message: "That poll doesn't exist, or it isn't yours.",
      isError: true,
    };
  }

  revalidatePath("/dashboard");
  return { message: "", isError: false };
}
