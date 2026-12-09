import { hideProjectForComplaint } from "@/lib/data/projects";
import { withMockMode } from "@/lib/data/mock-mode";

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

const complaints: Complaint[] = [
  {
    id: "complaint-ecopulse-1",
    projectId: "ecopulse",
    reason: "Невідповідний вміст",
    description: "Перевірити опис проєкту на відповідність правилам.",
    status: "new",
    createdAt: "2026-12-05T13:15:00Z",
  },
  {
    id: "complaint-studysync-1",
    projectId: "studysync",
    reason: "Спам або шахрайство",
    description: "Скарга на підозріле рекламне посилання.",
    status: "new",
    createdAt: "2026-12-06T09:30:00Z",
  },
];

let nextComplaintId = 1;

export async function listComplaints(): Promise<Complaint[]> {
  return await withMockMode(complaints);
}

export async function createComplaint(
  input: CreateComplaintInput,
): Promise<Complaint> {
  const complaint: Complaint = {
    ...input,
    id: `complaint-${nextComplaintId++}`,
    status: "new",
    createdAt: new Date().toISOString(),
  };
  complaints.push(complaint);
  return { ...complaint };
}

export async function resolveComplaint(
  complaintId: string,
  decision: "hidden" | "rejected",
): Promise<void> {
  const complaint = complaints.find((entry) => entry.id === complaintId);
  if (!complaint) {
    throw new Error("Скаргу не знайдено.");
  }
  if (decision === "hidden") {
    hideProjectForComplaint(complaint.projectId);
  }
  complaint.status = decision;
}
