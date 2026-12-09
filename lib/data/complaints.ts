export type ComplaintStatus = "new" | "hidden" | "rejected";

export type Complaint = {
  id: string;
  projectId: string;
  reason: string;
  description: string;
  status?: ComplaintStatus;
  createdAt?: string;
};

export type CreateComplaintInput = Omit<
  Complaint,
  "id" | "status" | "createdAt"
>;

// ЗАГЛУШКА: реалізація на кроці 13
export async function listComplaints(): Promise<Complaint[]> {
  return [];
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function createComplaint(
  input: CreateComplaintInput,
): Promise<Complaint> {
  return { id: "", ...input };
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function resolveComplaint(
  complaintId: string,
  decision: "hidden" | "rejected",
): Promise<void> {
  return;
}
