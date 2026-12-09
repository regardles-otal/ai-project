"use server";

import { revalidatePath } from "next/cache";
import { resolveComplaint } from "@/lib/data/complaints";

export async function resolveComplaintAction(formData: FormData) {
  const complaintId = String(formData.get("complaintId") ?? "");
  const projectId = String(formData.get("projectId") ?? "");
  const decision = String(formData.get("decision") ?? "");

  if (
    !complaintId ||
    !projectId ||
    (decision !== "hidden" && decision !== "rejected")
  ) {
    throw new Error("Некоректні дані для розгляду скарги.");
  }

  await resolveComplaint(complaintId, decision);
  revalidatePath("/");
  revalidatePath("/moderation");
  revalidatePath(`/projects/${projectId}`);
}
