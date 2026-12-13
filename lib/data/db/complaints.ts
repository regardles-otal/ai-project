import type {
  Complaint,
  CreateComplaintInput,
} from "@/lib/data/complaints";
import { db } from "@/lib/data/db/client";

function mapComplaint(row: {
  id: string;
  project_id: string;
  reason: string;
  description: string | null;
  status: "new" | "hidden" | "rejected";
  created_at: string;
}): Complaint {
  return {
    id: row.id,
    projectId: row.project_id,
    reason: row.reason,
    description: row.description ?? "",
    status: row.status,
    createdAt: row.created_at,
  };
}

export async function listComplaints(): Promise<Complaint[]> {
  const { data, error } = await db()
    .from("complaints")
    .select("id, project_id, reason, description, status, created_at");

  if (error) throw new Error(error.message);
  return data.map(mapComplaint);
}

export async function createComplaint(
  input: CreateComplaintInput,
): Promise<Complaint> {
  const { data: authData, error: authError } = await db().auth.getUser();
  if (authError) throw new Error(authError.message);
  if (!authData.user?.email) {
    throw new Error("Потрібно увійти, щоб подати скаргу.");
  }

  const { data: profile, error: profileError } = await db()
    .from("profiles")
    .select("id")
    .eq("email", authData.user.email.trim().toLowerCase())
    .maybeSingle();

  if (profileError) throw new Error(profileError.message);
  if (!profile) throw new Error("Профіль користувача не знайдено.");

  const { data, error } = await db()
    .from("complaints")
    .insert({
      project_id: input.projectId,
      reporter_id: profile.id,
      reason: input.reason,
      description: input.description,
    })
    .select("id, project_id, reason, description, status, created_at")
    .single();

  if (error) throw new Error(error.message);
  return mapComplaint(data);
}

export async function resolveComplaint(
  complaintId: string,
  decision: "hidden" | "rejected",
): Promise<void> {
  const { data: complaint, error: complaintError } = await db()
    .from("complaints")
    .select("project_id")
    .eq("id", complaintId)
    .maybeSingle();

  if (complaintError) throw new Error(complaintError.message);
  if (!complaint) throw new Error("Скаргу не знайдено.");

  if (decision === "hidden") {
    const { error: projectError } = await db()
      .from("projects")
      .update({ publication_status: "hidden" })
      .eq("id", complaint.project_id);
    if (projectError) throw new Error(projectError.message);
  }

  const { error } = await db()
    .from("complaints")
    .update({ status: decision })
    .eq("id", complaintId);
  if (error) throw new Error(error.message);
}
