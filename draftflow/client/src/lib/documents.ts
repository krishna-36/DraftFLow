import api from "@/api/axios";
import type { DraftDocument, DocumentsResponse } from "@/types/document";

export async function fetchDocuments() {
  const response = await api.get<DocumentsResponse>("/documents");
  return response.data;
}

export async function fetchDocument(documentId: string) {
  const response = await api.get<DraftDocument>(`/documents/${documentId}`);
  return response.data;
}

export async function createDocument(title: string) {
  const response = await api.post<DraftDocument>("/documents", { title });
  return response.data;
}

export async function renameDocument(documentId: string, title: string) {
  const response = await api.patch<DraftDocument>(`/documents/${documentId}`, {
    title,
  });
  return response.data;
}

export async function saveDocumentContent(documentId: string, content: string) {
  const response = await api.put<DraftDocument>(`/documents/${documentId}/content`, {
    content,
  });
  return response.data;
}

export async function deleteDocument(documentId: string) {
  await api.delete(`/documents/${documentId}`);
}

export async function shareDocument(documentId: string, email: string) {
  await api.post(`/documents/${documentId}/share`, { email });
}

export async function uploadDocument(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post<DraftDocument>("/upload", formData);
  return response.data;
}
