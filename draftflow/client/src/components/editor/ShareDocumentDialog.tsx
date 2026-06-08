import { useState } from "react";
import { Share2 } from "lucide-react";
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

interface ShareDocumentDialogProps {
  isSharing: boolean;
  onShare: (email: string) => Promise<void>;
}

export function ShareDocumentDialog({ isSharing, onShare }: ShareDocumentDialogProps) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setMessage("Enter an email address to share with.");
      return;
    }

    try {
      await onShare(trimmed);
      setEmail("");
      setMessage("Shared successfully.");
    } catch (shareError) {
      setMessage(shareError instanceof Error ? shareError.message : "Failed to share document.");
    }
  };

  return (
    <Dialog
      onOpenChange={(value) => {
        setOpen(value);
        setMessage("");
      }}
      open={open}
    >
      <DialogTrigger asChild>
        <Button type="button" variant="accent">
          <Share2 />
          Share
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Share document</DialogTitle>
            <DialogDescription>Invite an existing DraftFlow user by email.</DialogDescription>
          </DialogHeader>
          <div className="mt-5 space-y-2">
            <Label htmlFor="share-email">Email</Label>
            <Input
              autoFocus
              id="share-email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="teammate@example.com"
              type="email"
              value={email}
            />
            {message && <p className="text-sm text-muted-foreground">{message}</p>}
          </div>
          <DialogFooter className="mt-6">
            <Button onClick={() => setOpen(false)} type="button" variant="outline">
              Done
            </Button>
            <Button disabled={isSharing} type="submit">
              {isSharing ? "Sharing..." : "Share document"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
