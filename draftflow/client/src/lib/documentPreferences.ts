export interface DocumentPreference {
  favorite: boolean;
  pinned: boolean;
}

export type DocumentPreferenceMap = Record<string, DocumentPreference>;

const STORAGE_KEY = "draftflow:document-preferences";

export function getDocumentPreferences(): DocumentPreferenceMap {
  const value = localStorage.getItem(STORAGE_KEY);

  if (!value) {
    return {};
  }

  try {
    return JSON.parse(value) as DocumentPreferenceMap;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return {};
  }
}

export function saveDocumentPreferences(preferences: DocumentPreferenceMap) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
}

export function getDocumentPreference(preferences: DocumentPreferenceMap, documentId: string) {
  return preferences[documentId] ?? { favorite: false, pinned: false };
}
