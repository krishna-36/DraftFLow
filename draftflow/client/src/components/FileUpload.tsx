import type { ChangeEvent } from "react";
import api from "../api/axios";
import loadDocuments from "../pages/DashboardPage"
import { useNavigate } from "react-router-dom";

export default function FileUpload() {

  const navigate = useNavigate();
  const uploadFile = async (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const formData = new FormData();

    formData.append("file", file);

    const response = await api.post(
      "/upload",
      formData
    );

    navigate(`/documents/${response.data.id}`);
  };

  return (
    <input
      type="file"
      accept=".txt,.md"
      onChange={uploadFile}
    />
  );
}