import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, Check, Copy, Download, FileCode2, FileText } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { RenameDocumentDialog } from "@/components/editor/RenameDocumentDialog";
import { RichTextEditor } from "@/components/editor/RichTextEditor";
import { SaveStatusBadge } from "@/components/editor/SaveStatusBadge";
import { ShareDocumentDialog } from "@/components/editor/ShareDocumentDialog";
import { AppShell } from "@/layouts/AppShell";
import { useDebouncedCallback } from "@/hooks/useDebouncedCallback";
import {
  fetchDocument,
  renameDocument,
  saveDocumentContent,
  shareDocument,
} from "@/lib/documents";
import { getErrorMessage } from "@/lib/errors";
import { exportDocumentAsHtml, exportDocumentAsText } from "@/lib/exportDocument";
import type { DraftDocument, SaveStatus } from "@/types/document";

export default function EditorPage() {
  const { id } = useParams();
  const [document, setDocument] = useState<DraftDocument | null>(null);
  const [currentContent, setCurrentContent] = useState("");
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("saved");
  const [error, setError] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isRenaming, setIsRenaming] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  useEffect(() => {
    void loadDocument();
  }, [id]);

  const loadDocument = async () => {
    if (!id) {
      setError("Missing document id.");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const loadedDocument = await fetchDocument(id);
      setDocument(loadedDocument);
      setCurrentContent(loadedDocument.content);
    } catch (loadError) {
      setError(getErrorMessage(loadError, "Document not found."));
    } finally {
      setIsLoading(false);
    }
  };

  const handleRenameDocument = async (title: string) => {
    if (!id) {
      return;
    }

    setIsRenaming(true);
    setError("");

    try {
      setDocument(await renameDocument(id, title));
    } catch (renameError) {
      setError(getErrorMessage(renameError, "Failed to rename document."));
      throw renameError;
    } finally {
      setIsRenaming(false);
    }
  };

  const saveContent = useCallback(
    async (content: string) => {
      if (!id) {
        return;
      }

      setSaveStatus("saving");

      try {
        await saveDocumentContent(id, content);
        setSaveStatus("saved");
      } catch {
        setSaveStatus("failed");
      }
    },
    [id],
  );

  const debouncedSave = useDebouncedCallback((content: string) => {
    void saveContent(content);
  }, 700);

  const handleEditorChange = (content: string) => {
    setCurrentContent(content);
    setSaveStatus("dirty");
    debouncedSave(content);
  };

  const handleShareDocument = async (email: string) => {
    if (!id) {
      return;
    }

    setIsSharing(true);
    setError("");

    try {
      await shareDocument(id, email);
    } catch (shareError) {
      const message = getErrorMessage(shareError, "Failed to share document.");
      setError(message);
      throw new Error(message);
    } finally {
      setIsSharing(false);
    }
  };

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1600);
  };

  return (
    <AppShell>
      <main className="min-h-screen bg-background">
        <header className="sticky top-0 z-30 border-b border-border bg-background/88 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <Button asChild size="icon" variant="ghost">
                <Link aria-label="Back to dashboard" to="/dashboard">
                  <ArrowLeft />
                </Link>
              </Button>
              <span className="hidden size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground sm:flex">
                <FileText className="size-5" />
              </span>
              <div className="min-w-0">
                {isLoading ? (
                  <Skeleton className="h-7 w-56" />
                ) : (
                  <h1 className="truncate text-xl font-semibold tracking-normal sm:text-2xl">
                    {document?.title ?? "Untitled"}
                  </h1>
                )}
                <div className="mt-1">
                  <SaveStatusBadge status={saveStatus} />
                </div>
              </div>
            </div>

            {document && (
              <div className="flex flex-wrap items-center gap-2">
                <Button onClick={handleCopyLink} type="button" variant="outline">
                  {copiedLink ? <Check /> : <Copy />}
                  {copiedLink ? "Copied" : "Copy link"}
                </Button>
                <Button
                  onClick={() => exportDocumentAsText(document.title, currentContent)}
                  type="button"
                  variant="outline"
                >
                  <Download />
                  TXT
                </Button>
                <Button
                  onClick={() => exportDocumentAsHtml(document.title, currentContent)}
                  type="button"
                  variant="outline"
                >
                  <FileCode2 />
                  HTML
                </Button>
                <RenameDocumentDialog
                  currentTitle={document.title}
                  isRenaming={isRenaming}
                  onRename={handleRenameDocument}
                />
                <ShareDocumentDialog isSharing={isSharing} onShare={handleShareDocument} />
              </div>
            )}
          </div>
        </header>

        {error && (
          <div className="mx-auto mt-5 max-w-4xl px-5">
            <div className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {error}
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="mx-auto max-w-4xl space-y-5 px-5 py-12">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-11/12" />
            <Skeleton className="h-5 w-10/12" />
          </div>
        ) : document ? (
          <RichTextEditor content={document.content} onChange={handleEditorChange} />
        ) : (
          <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-20 text-center">
            <FileText className="mb-4 size-10 text-muted-foreground" />
            <h2 className="text-xl font-semibold">Document unavailable</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              The document could not be loaded with the current session.
            </p>
            <Button asChild className="mt-6" variant="accent">
              <Link to="/dashboard">Back to dashboard</Link>
            </Button>
          </div>
        )}
      </main>
    </AppShell>
  );
}
