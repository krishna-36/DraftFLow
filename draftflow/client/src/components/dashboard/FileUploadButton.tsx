import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FileUploadButtonProps {
  onUpload: (file: File) => Promise<void>;
}

export function FileUploadButton({ onUpload }: FileUploadButtonProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setIsUploading(true);

    try {
      await onUpload(file);
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  };

  return (
    <>
      <input
        className="sr-only"
        onChange={handleChange}
        ref={inputRef}
        type="file"
      />
      <Button
        disabled={isUploading}
        onClick={() => inputRef.current?.click()}
        type="button"
        variant="outline"
      >
        <Upload />
        {isUploading ? "Uploading..." : "Upload any file"}
      </Button>
    </>
  );
}
