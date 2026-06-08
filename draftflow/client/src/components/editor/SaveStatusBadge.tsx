import { AlertCircle, CheckCircle2, Clock3, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { SaveStatus } from "@/types/document";

export function SaveStatusBadge({ status }: { status: SaveStatus }) {
  if (status === "saving") {
    return (
      <Badge className="gap-1.5" variant="warning">
        <Loader2 className="size-3 animate-spin" />
        Saving
      </Badge>
    );
  }

  if (status === "dirty") {
    return (
      <Badge className="gap-1.5" variant="outline">
        <Clock3 className="size-3" />
        Unsaved
      </Badge>
    );
  }

  if (status === "failed") {
    return (
      <Badge className="gap-1.5" variant="destructive">
        <AlertCircle className="size-3" />
        Failed
      </Badge>
    );
  }

  return (
    <Badge className="gap-1.5" variant="success">
      <CheckCircle2 className="size-3" />
      Saved
    </Badge>
  );
}
