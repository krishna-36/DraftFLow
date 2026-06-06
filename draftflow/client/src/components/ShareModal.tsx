import { useState } from "react";
import api from "../api/axios";

interface Props {
  documentId: string;
}

export default function ShareModal({
  documentId,
}: Props) {
  const [email, setEmail] =
    useState("");

  const shareDocument = async () => {
    try {
      await api.post(
        `/documents/${documentId}/share`,
        { email }
      );

      alert("Document shared");
      setEmail("");
    } catch {
      alert("Failed to share");
    }
  };

  return (
    <div>
      <input
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
        placeholder="bob@test.com"
      />

      <button onClick={shareDocument}>
        Share
      </button>
    </div>
  );
}