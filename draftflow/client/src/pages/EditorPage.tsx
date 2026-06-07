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
    try {
      const response = await api.get(
        `/documents/${id}`
      );

      setDocument(response.data);
    } catch (error) {
      console.error(error);

      alert("Document not found");
    }
  };

  const renameDocument = async () => {
    const title = prompt(
      "Enter new document name",
      document?.title
    );

    if (!title?.trim()) {
      return;
    }

    try {
      const response = await api.patch(
        `/documents/${id}`,
        {
          title: title.trim(),
        }
      );

      setDocument(response.data);
    } catch (error) {
      console.error(error);
    }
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

      <button onClick={renameDocument}>
        Rename
      </button>

      <Editor
        content={document.content}
        onChange={saveContent}
      />
    </div>
  );
}