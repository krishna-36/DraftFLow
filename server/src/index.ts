import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import documentRoutes from "./routes/document.routes.js";
import uploadRoutes from "./routes/upload.routes.js";

import authRoutes from "./routes/auth.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/documents", documentRoutes);

app.get("/health", (_, res) => {
  res.json({ ok: true });
});

app.use("/auth", authRoutes);

app.use("/upload", uploadRoutes);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

