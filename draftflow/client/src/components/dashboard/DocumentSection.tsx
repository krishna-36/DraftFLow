import { FilePlus2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DocumentCard } from "@/components/dashboard/DocumentCard";
import type { DraftDocument } from "@/types/document";
import type { DocumentPreferenceMap } from "@/lib/documentPreferences";
import { getDocumentPreference } from "@/lib/documentPreferences";

interface DocumentSectionProps {
  canDelete?: boolean;
  documents: DraftDocument[];
  emptyAction?: () => void;
  emptyActionLabel?: string;
  emptyDescription: string;
  emptyTitle: string;
  label?: string;
  onDelete?: (document: DraftDocument) => void;
  onToggleFavorite?: (documentId: string) => void;
  onTogglePin?: (documentId: string) => void;
  onOpen: (document: DraftDocument) => void;
  preferences?: DocumentPreferenceMap;
  title: string;
  viewMode?: "grid" | "list";
}

export function DocumentSection({
  canDelete = false,
  documents,
  emptyAction,
  emptyActionLabel,
  emptyDescription,
  emptyTitle,
  label,
  onDelete,
  onToggleFavorite,
  onTogglePin,
  onOpen,
  preferences = {},
  title,
  viewMode = "grid",
}: DocumentSectionProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-normal">{title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{documents.length} documents</p>
        </div>
      </div>

      {documents.length > 0 ? (
        <div className={viewMode === "grid" ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-3" : "space-y-3"}>
          {documents.map((document) => (
            <DocumentCard
              canDelete={canDelete}
              document={document}
              favorite={getDocumentPreference(preferences, document.id).favorite}
              key={document.id}
              label={label}
              onDelete={onDelete}
              onOpen={onOpen}
              onToggleFavorite={onToggleFavorite}
              onTogglePin={onTogglePin}
              pinned={getDocumentPreference(preferences, document.id).pinned}
              viewMode={viewMode}
            />
          ))}
        </div>
      ) : (
        <div className="flex min-h-[220px] flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card/60 px-6 py-10 text-center">
          <span className="mb-4 flex size-12 items-center justify-center rounded-md bg-secondary">
            <FilePlus2 className="size-5 text-muted-foreground" />
          </span>
          <h3 className="text-base font-semibold">{emptyTitle}</h3>
          <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{emptyDescription}</p>
          {emptyAction && emptyActionLabel && (
            <Button className="mt-5" onClick={emptyAction} type="button" variant="accent">
              {emptyActionLabel}
            </Button>
          )}
        </div>
      )}
    </section>
  );
}
