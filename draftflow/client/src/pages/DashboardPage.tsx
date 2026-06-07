import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import FileUpload from "../components/FileUpload";



export default function DashboardPage() {
  const [documents, setDocuments] =
    useState<any>(null);

  const navigate = useNavigate();

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    const response = await api.get(
      "/documents"
    );

    setDocuments(response.data);
  };

  const createDocument = async () => {
    const title = prompt(
      "Enter document name"
    );

    if (!title?.trim()) {
      return;
    }
    const response = await api.post(
      "/documents",
      {
        title: title.trim(),
      }
    );

    navigate(
      `/documents/${response.data.id}`
    );
  };

  const deleteDocument = async (
    documentId: string
  ) => {
    const confirmed = confirm(
      "Delete this document?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(
        `/documents/${documentId}`
      );

      loadDocuments();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>Dashboard</h1>

      <button onClick={createDocument}>
        New Document
      </button>

      <FileUpload />

      <h2>Owned Documents</h2>

      {documents?.owned?.map((doc: any) => (
        <div
          key={doc.id}
          style={{
            border: "1px solid #ccc",
            padding: "12px",
            marginBottom: "12px",
            cursor: "pointer",
            gap: "20px",
          }}
        >
          <h3>{doc.title}</h3>

          <button style={{marginRight:"20px"}}
            onClick={() =>
              navigate(`/documents/${doc.id}`)
            }
          >
            Open
          </button>

          <button
            onClick={() =>
              deleteDocument(doc.id)
            }
          >
            Delete
          </button>

        </div>
      ))}



      <h2>Shared Documents</h2>

      {documents?.shared?.map((doc: any) => (
        <div
          key={doc.id}
          style={{
            border: "1px solid #ccc",
            padding: "12px",
            marginBottom: "12px",
          }}
        >
          <h3>{doc.title}</h3>

          <p>
            Shared by: {doc.owner?.email}
          </p>

          <button
            onClick={() =>
              navigate(`/documents/${doc.id}`)
            }
          >
            Open
          </button>

          <button
            onClick={() =>
              deleteDocument(doc.id)
            }
          >
            Delete
          </button>

        </div>
      ))}
    </div>
  );
}