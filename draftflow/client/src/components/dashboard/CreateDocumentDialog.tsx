import { useEffect, useState } from "react";
import { FilePlus2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface CreateDocumentDialogProps {
  isCreating: boolean;
  onCreate: (title: string) => Promise<void>;
  onOpenChange: (open: boolean) => void;
  open: boolean;
}

export function CreateDocumentDialog({
  isCreating,
  onCreate,
  onOpenChange,
  open,
}: CreateDocumentDialogProps) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setTitle("");
      setError("");
    }
  }, [open]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = title.trim();

    if (!trimmed) {
      setError("Name the document before creating it.");
      return;
    }

    await onCreate(trimmed);
  };

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>New document</DialogTitle>
            <DialogDescription>Create a blank DraftFlow document.</DialogDescription>
          </DialogHeader>
          <div className="mt-5 space-y-2">
            <Label htmlFor="new-document-title">Document name</Label>
            <Input
              autoFocus
              id="new-document-title"
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Project brief"
              value={title}
            />
            {error && <p className="text-sm text-destructive">{error}</p>}
          </div>
          <DialogFooter className="mt-6">
            <Button onClick={() => onOpenChange(false)} type="button" variant="outline">
              Cancel
            </Button>
            <Button disabled={isCreating} type="submit" variant="accent">
              <FilePlus2 />
              {isCreating ? "Creating..." : "Create document"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
