import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ShareModal from "../components/ShareModal";

import api from "../api/axios";
import Editor from "../components/Editor";

export default function EditorPage() {
  const { id } = useParams();

  const [document, setDocument] =
    useState<any>(null);

  useEffect(() => {
    loadDocument();
  }, []);

  const loadDocument = async () => {
    const response = await api.get(
      `/documents/${id}`
    );

    setDocument(response.data);
  };

  const saveContent = async (
    content: string
  ) => {
    await api.put(
      `/documents/${id}/content`,
      {
        content,
      }
    );
  };

  if (!document) {
    return <h1>Loading...</h1>;
  }

  return (
    <div>
      <h1>{document.title}</h1>

      <ShareModal documentId={document.id} />

      <Editor
        content={document.content}
        onChange={saveContent}
      />
    </div>
  );
}