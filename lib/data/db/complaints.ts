import type {
  Complaint,
  CreateComplaintInput,
} from "@/lib/data/complaints";

// ЗАГЛУШКА: реалізація на кроці 13.
export async function listComplaints(): Promise<Complaint[]> {
  return [];
}

// ЗАГЛУШКА: реалізація на кроці 13.
export async function createComplaint(
  input: CreateComplaintInput,
): Promise<Complaint> {
  return { ...input, id: "" };
}

// ЗАГЛУШКА: реалізація на кроці 13.
export async function resolveComplaint(
  complaintId: string,
  decision: "hidden" | "rejected",
): Promise<void> {
  void complaintId;
  void decision;
  return;
}
