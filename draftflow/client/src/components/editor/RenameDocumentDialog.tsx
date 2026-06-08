import { useEffect, useState } from "react";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface RenameDocumentDialogProps {
  currentTitle: string;
  isRenaming: boolean;
  onRename: (title: string) => Promise<void>;
}

export function RenameDocumentDialog({
  currentTitle,
  isRenaming,
  onRename,
}: RenameDocumentDialogProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(currentTitle);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setTitle(currentTitle);
      setError("");
    }
  }, [currentTitle, open]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = title.trim();

    if (!trimmed) {
      setError("Document title cannot be empty.");
      return;
    }

    await onRename(trimmed);
    setOpen(false);
  };

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger asChild>
        <Button type="button" variant="outline">
          <Pencil />
          Rename
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Rename document</DialogTitle>
            <DialogDescription>Update the title shown across DraftFlow.</DialogDescription>
          </DialogHeader>
          <div className="mt-5 space-y-2">
            <Label htmlFor="rename-document-title">Title</Label>
            <Input
              autoFocus
              id="rename-document-title"
              onChange={(event) => setTitle(event.target.value)}
              value={title}
            />
            {error && <p className="text-sm text-destructive">{error}</p>}
          </div>
          <DialogFooter className="mt-6">
            <Button onClick={() => setOpen(false)} type="button" variant="outline">
              Cancel
            </Button>
            <Button disabled={isRenaming} type="submit">
              {isRenaming ? "Renaming..." : "Save title"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
