import {
  CalendarClock,
  FileText,
  MoreHorizontal,
  Pin,
  PinOff,
  Star,
  Trash2,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { DraftDocument } from "@/types/document";
import { cn } from "@/lib/utils";

interface DocumentCardProps {
  document: DraftDocument;
  canDelete?: boolean;
  favorite?: boolean;
  label?: string;
  pinned?: boolean;
  onDelete?: (document: DraftDocument) => void;
  onToggleFavorite?: (documentId: string) => void;
  onTogglePin?: (documentId: string) => void;
  onOpen: (document: DraftDocument) => void;
  viewMode?: "grid" | "list";
}

function getPreview(content: string) {
  if (!content.trim()) {
    return "A fresh page waiting for its first thought.";
  }

  const parsed = new DOMParser().parseFromString(content, "text/html");
  return (parsed.body.textContent ?? content).replace(/\s+/g, " ").trim().slice(0, 140);
}

function formatUpdatedAt(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function DocumentCard({
  document,
  canDelete = false,
  favorite = false,
  label,
  pinned = false,
  onDelete,
  onToggleFavorite,
  onTogglePin,
  onOpen,
  viewMode = "grid",
}: DocumentCardProps) {
  if (viewMode === "list") {
    return (
      <Card className="group overflow-hidden transition-colors hover:border-input hover:bg-card/80">
        <div className="grid gap-3 p-4 sm:grid-cols-[1fr_auto] sm:items-center">
          <button
            className="flex min-w-0 items-center gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => onOpen(document)}
            type="button"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
              <FileText className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-2">
                <span className="truncate text-base font-semibold">{document.title}</span>
                {pinned && <Pin className="size-3.5 shrink-0 text-muted-foreground" />}
                {favorite && <Star className="size-3.5 shrink-0 fill-accent text-accent-foreground" />}
              </span>
              <span className="mt-1 block truncate text-sm text-muted-foreground">
                {getPreview(document.content)}
              </span>
            </span>
          </button>

          <div className="flex items-center justify-between gap-2 sm:justify-end">
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              <CalendarClock className="size-3.5" />
              {formatUpdatedAt(document.updatedAt)}
            </span>
            <div className="flex items-center gap-1">
              {onTogglePin && (
                <Button
                  aria-label={pinned ? `Unpin ${document.title}` : `Pin ${document.title}`}
                  onClick={() => onTogglePin(document.id)}
                  size="icon-sm"
                  type="button"
                  variant="ghost"
                >
                  {pinned ? <PinOff /> : <Pin />}
                </Button>
              )}
              {onToggleFavorite && (
                <Button
                  aria-label={
                    favorite ? `Remove ${document.title} from favorites` : `Favorite ${document.title}`
                  }
                  onClick={() => onToggleFavorite(document.id)}
                  size="icon-sm"
                  type="button"
                  variant="ghost"
                >
                  <Star className={cn(favorite && "fill-accent text-accent-foreground")} />
                </Button>
              )}
              {canDelete && onDelete && (
                <Button
                  aria-label={`Delete ${document.title}`}
                  onClick={() => onDelete(document)}
                  size="icon-sm"
                  type="button"
                  variant="ghost"
                >
                  <Trash2 className="text-destructive" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card
      className="group flex min-h-[188px] flex-col overflow-hidden transition-all duration-200 hover:translate-y-[-2px] hover:border-input hover:shadow-lg"
    >
      <button
        className="flex flex-1 flex-col p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={() => onOpen(document)}
        type="button"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <span className="flex size-10 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
            <FileText className="size-5" />
          </span>
          <div className="flex items-center gap-1">
            {pinned && (
              <span className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary px-2 py-1 text-xs">
                <Pin className="size-3" />
                Pinned
              </span>
            )}
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full border border-border px-2 py-1 text-xs text-muted-foreground",
                label === "Shared" && "bg-accent/20 text-accent-foreground",
              )}
            >
              {label === "Shared" ? <Users className="size-3" /> : <MoreHorizontal className="size-3" />}
              {label ?? "Owned"}
            </span>
          </div>
        </div>

        <h3 className="line-clamp-2 flex items-start gap-2 text-lg font-semibold leading-tight tracking-normal">
          <span>{document.title}</span>
          {favorite && <Star className="mt-0.5 size-4 shrink-0 fill-accent text-accent-foreground" />}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
          {getPreview(document.content)}
        </p>
      </button>

      <div className="flex items-center justify-between gap-3 border-t border-border px-5 py-3 text-xs text-muted-foreground">
        <span className="flex min-w-0 items-center gap-2">
          <CalendarClock className="size-3.5 shrink-0" />
          <span className="truncate">{formatUpdatedAt(document.updatedAt)}</span>
        </span>
        <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100">
          {onTogglePin && (
            <Button
              aria-label={pinned ? `Unpin ${document.title}` : `Pin ${document.title}`}
              onClick={() => onTogglePin(document.id)}
              size="icon-sm"
              type="button"
              variant="ghost"
            >
              {pinned ? <PinOff /> : <Pin />}
            </Button>
          )}
          {onToggleFavorite && (
            <Button
              aria-label={
                favorite ? `Remove ${document.title} from favorites` : `Favorite ${document.title}`
              }
              onClick={() => onToggleFavorite(document.id)}
              size="icon-sm"
              type="button"
              variant="ghost"
            >
              <Star className={cn(favorite && "fill-accent text-accent-foreground")} />
            </Button>
          )}
          {canDelete && onDelete && (
            <Button
              aria-label={`Delete ${document.title}`}
              onClick={() => onDelete(document)}
              size="icon-sm"
              type="button"
              variant="ghost"
            >
              <Trash2 className="text-destructive" />
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
