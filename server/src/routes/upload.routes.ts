import { Router } from "express";
import multer from "multer";

import { authMiddleware } from "../middleware/auth.middleware.js";
import { importDocument } from "../controllers/upload.controller.js";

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

export default router;