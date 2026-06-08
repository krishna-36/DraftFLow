import { Router } from "express";
import multer from "multer";

import { authMiddleware } from "../middleware/auth.middleware.js";
import {
  downloadUploadedFile,
  importDocument,
} from "../controllers/upload.controller.js";

const upload = multer({
  dest: "uploads/",
});

const router = Router();

router.post(
  "/",
  authMiddleware,
  upload.single("file"),
  importDocument
);

router.get(
  "/files/:filename",
  downloadUploadedFile
);

export default router;
