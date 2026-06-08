import { useEffect, useMemo, useState } from "react";
import { Clock3, FilePlus2, LayoutGrid, List, Pin, Search, Star, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CreateDocumentDialog } from "@/components/dashboard/CreateDocumentDialog";
import { DashboardSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { DeleteDocumentDialog } from "@/components/dashboard/DeleteDocumentDialog";
import { DocumentSection } from "@/components/dashboard/DocumentSection";
import { FileUploadButton } from "@/components/dashboard/FileUploadButton";
import { AppShell } from "@/layouts/AppShell";
import {
  createDocument,
  deleteDocument,
  fetchDocuments,
  uploadDocument,
} from "@/lib/documents";
import {
  getDocumentPreference,
  getDocumentPreferences,
  saveDocumentPreferences,
  type DocumentPreferenceMap,
} from "@/lib/documentPreferences";
import { getErrorMessage } from "@/lib/errors";
import type { DocumentsResponse, DraftDocument } from "@/types/document";

type SortOption = "updated" | "created" | "title";
type ViewMode = "grid" | "list";

export default function DashboardPage() {
  const [documents, setDocuments] = useState<DocumentsResponse>({
    owned: [],
    shared: [],
  });
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("updated");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [preferences, setPreferences] = useState<DocumentPreferenceMap>(() =>
    getDocumentPreferences(),
  );
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<DraftDocument | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    void loadDocuments();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() === "n" &&
        !event.metaKey &&
        !event.ctrlKey &&
        document.activeElement instanceof HTMLElement &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)
      ) {
        setCreateOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const loadDocuments = async () => {
    setIsLoading(true);
    setError("");

    try {
      setDocuments(await fetchDocuments());
    } catch (loadError) {
      setError(getErrorMessage(loadError, "Failed to load documents."));
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateDocument = async (title: string) => {
    setIsCreating(true);
    setError("");

    try {
      const document = await createDocument(title);
      setCreateOpen(false);
      navigate(`/documents/${document.id}`);
    } catch (createError) {
      setError(getErrorMessage(createError, "Failed to create document."));
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteDocument = async () => {
    if (!pendingDelete) {
      return;
    }

    setIsDeleting(true);
    setError("");
    try {
      await deleteDocument(pendingDelete.id);
      setDocuments((current) => ({
        ...current,
        owned: current.owned.filter((document) => document.id !== pendingDelete.id),
      }));
      setPendingDelete(null);
    } catch (deleteError) {
      setError(getErrorMessage(deleteError, "Failed to delete document."));
    } finally {
      setIsDeleting(false);
    }
  };

  const handleUpload = async (file: File) => {
    setError("");

    try {
      const document = await uploadDocument(file);
      navigate(`/documents/${document.id}`);
    } catch (uploadError) {
      setError(getErrorMessage(uploadError, "Failed to upload document."));
    }
  };

  const updatePreferences = (updater: (current: DocumentPreferenceMap) => DocumentPreferenceMap) => {
    setPreferences((current) => {
      const next = updater(current);
      saveDocumentPreferences(next);
      return next;
    });
  };

  const toggleFavorite = (documentId: string) => {
    updatePreferences((current) => {
      const existing = getDocumentPreference(current, documentId);

      return {
        ...current,
        [documentId]: {
          ...existing,
          favorite: !existing.favorite,
        },
      };
    });
  };

  const togglePin = (documentId: string) => {
    updatePreferences((current) => {
      const existing = getDocumentPreference(current, documentId);

      return {
        ...current,
        [documentId]: {
          ...existing,
          pinned: !existing.pinned,
        },
      };
    });
  };

  const filteredDocuments = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    const matches = (document: DraftDocument) =>
      [document.title, document.content, document.owner?.email]
        .filter(Boolean)
        .some((value) => value?.toLowerCase().includes(normalized));

    const sortDocuments = (items: DraftDocument[]) =>
      [...items]
        .filter((document) => (!normalized ? true : matches(document)))
        .sort((first, second) => {
          const firstPreference = getDocumentPreference(preferences, first.id);
          const secondPreference = getDocumentPreference(preferences, second.id);

          if (firstPreference.pinned !== secondPreference.pinned) {
            return firstPreference.pinned ? -1 : 1;
          }

          if (firstPreference.favorite !== secondPreference.favorite) {
            return firstPreference.favorite ? -1 : 1;
          }

          if (sortBy === "title") {
            return first.title.localeCompare(second.title);
          }

          const firstDate = new Date(sortBy === "created" ? first.createdAt : first.updatedAt).getTime();
          const secondDate = new Date(
            sortBy === "created" ? second.createdAt : second.updatedAt,
          ).getTime();

          return secondDate - firstDate;
        });

    return {
      owned: sortDocuments(documents.owned),
      shared: sortDocuments(documents.shared),
    };
  }, [documents, preferences, query, sortBy]);

  const stats = useMemo(() => {
    const allDocuments = [...documents.owned, ...documents.shared];

    return {
      favorites: allDocuments.filter((document) => getDocumentPreference(preferences, document.id).favorite)
        .length,
      owned: documents.owned.length,
      pinned: allDocuments.filter((document) => getDocumentPreference(preferences, document.id).pinned)
        .length,
      shared: documents.shared.length,
    };
  }, [documents, preferences]);

  return (
    <AppShell>
      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Workspace</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-normal sm:text-5xl">
              Documents
            </h1>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative min-w-0 sm:w-80">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                className="pl-9"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search documents"
                value={query}
              />
            </div>
            <select
              aria-label="Sort documents"
              className="h-10 rounded-md border border-input bg-background px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              value={sortBy}
            >
              <option value="updated">Recently updated</option>
              <option value="created">Recently created</option>
              <option value="title">Title A-Z</option>
            </select>
            <div className="flex rounded-md border border-border bg-card p-1">
              <Button
                aria-label="Grid view"
                className={viewMode === "grid" ? "bg-secondary" : ""}
                onClick={() => setViewMode("grid")}
                size="icon-sm"
                type="button"
                variant="ghost"
              >
                <LayoutGrid />
              </Button>
              <Button
                aria-label="List view"
                className={viewMode === "list" ? "bg-secondary" : ""}
                onClick={() => setViewMode("list")}
                size="icon-sm"
                type="button"
                variant="ghost"
              >
                <List />
              </Button>
            </div>
            <FileUploadButton onUpload={handleUpload} />
            <Button onClick={() => setCreateOpen(true)} type="button" variant="accent">
              <FilePlus2 />
              New
            </Button>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {isLoading ? (
          <DashboardSkeleton />
        ) : (
          <div className="space-y-10">
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <Card className="flex items-center gap-3 p-4">
                <span className="flex size-10 items-center justify-center rounded-md bg-secondary">
                  <FilePlus2 className="size-4" />
                </span>
                <span>
                  <span className="block text-2xl font-semibold">{stats.owned}</span>
                  <span className="text-sm text-muted-foreground">Owned</span>
                </span>
              </Card>
              <Card className="flex items-center gap-3 p-4">
                <span className="flex size-10 items-center justify-center rounded-md bg-secondary">
                  <Users className="size-4" />
                </span>
                <span>
                  <span className="block text-2xl font-semibold">{stats.shared}</span>
                  <span className="text-sm text-muted-foreground">Shared</span>
                </span>
              </Card>
              <Card className="flex items-center gap-3 p-4">
                <span className="flex size-10 items-center justify-center rounded-md bg-secondary">
                  <Pin className="size-4" />
                </span>
                <span>
                  <span className="block text-2xl font-semibold">{stats.pinned}</span>
                  <span className="text-sm text-muted-foreground">Pinned</span>
                </span>
              </Card>
              <Card className="flex items-center gap-3 p-4">
                <span className="flex size-10 items-center justify-center rounded-md bg-secondary">
                  <Star className="size-4" />
                </span>
                <span>
                  <span className="block text-2xl font-semibold">{stats.favorites}</span>
                  <span className="text-sm text-muted-foreground">Favorites</span>
                </span>
              </Card>
            </div>

            <div className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
              <Clock3 className="mr-2 inline size-4 align-text-bottom" />
              Press <span className="font-medium text-foreground">N</span> anywhere on the dashboard
              to create a new document.
            </div>

            <DocumentSection
              canDelete
              documents={filteredDocuments.owned}
              emptyAction={() => setCreateOpen(true)}
              emptyActionLabel="Create document"
              emptyDescription={
                query
                  ? "No owned documents match your search."
                  : "Start with a blank document or upload any file type."
              }
              emptyTitle={query ? "No owned matches" : "No owned documents yet"}
              label="Owned"
              onDelete={setPendingDelete}
              onOpen={(document) => navigate(`/documents/${document.id}`)}
              onToggleFavorite={toggleFavorite}
              onTogglePin={togglePin}
              preferences={preferences}
              title="Owned"
              viewMode={viewMode}
            />

            <DocumentSection
              documents={filteredDocuments.shared}
              emptyDescription={
                query
                  ? "No shared documents match your search."
                  : "Documents shared with you will appear here."
              }
              emptyTitle={query ? "No shared matches" : "No shared documents yet"}
              label="Shared"
              onOpen={(document) => navigate(`/documents/${document.id}`)}
              onToggleFavorite={toggleFavorite}
              onTogglePin={togglePin}
              preferences={preferences}
              title="Shared"
              viewMode={viewMode}
            />
          </div>
        )}
      </main>

      <CreateDocumentDialog
        isCreating={isCreating}
        onCreate={handleCreateDocument}
        onOpenChange={setCreateOpen}
        open={createOpen}
      />
      <DeleteDocumentDialog
        document={pendingDelete}
        isDeleting={isDeleting}
        onConfirm={handleDeleteDocument}
        onOpenChange={(open) => {
          if (!open) {
            setPendingDelete(null);
          }
        }}
      />
    </AppShell>
  );
}
