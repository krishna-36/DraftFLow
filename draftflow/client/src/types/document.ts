export interface DocumentOwner {
  email: string;
}

export interface DraftDocument {
  id: string;
  title: string;
  content: string;
  ownerId: string;
  owner?: DocumentOwner;
  createdAt: string;
  updatedAt: string;
}

export interface DocumentsResponse {
  owned: DraftDocument[];
  shared: DraftDocument[];
}

export type SaveStatus = "saved" | "dirty" | "saving" | "failed";
