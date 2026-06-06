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
    const response = await api.post(
      "/documents",
      {
        title: "Untitled Document",
      }
    );

    loadDocuments();

    navigate(
      `/documents/${response.data.id}`
    );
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
          }}
        >
          <h3>{doc.title}</h3>

          <button
            onClick={() =>
              navigate(`/documents/${doc.id}`)
            }
          >
            Open
          </button>
        </div>
      ))}

      <button onClick={createDocument}>
        New Document
      </button>

      <h2>Shared Documents</h2>

      <pre>
        {JSON.stringify(
          documents?.shared,
          null,
          2
        )}
      </pre>
    </div>
  );
}