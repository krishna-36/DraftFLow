import { useEffect, useState } from "react";
import api from "../api/axios";

export default function DashboardPage() {
  const [documents, setDocuments] =
    useState<any>(null);

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    const response = await api.get(
      "/documents"
    );

    setDocuments(response.data);
  };

  return (
    <div>
      <h1>Dashboard</h1>

      <h2>Owned Documents</h2>

      <pre>
        {JSON.stringify(
          documents?.owned,
          null,
          2
        )}
      </pre>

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