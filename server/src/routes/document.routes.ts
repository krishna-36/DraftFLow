import { Router } from "express";

import { authMiddleware } from "../middleware/auth.middleware.js";
import {
    createDocument,
    getDocuments,
    getDocument,
    renameDocument,
    updateDocumentContent,
    shareDocument,
    deleteDocument
} from "../controllers/document.controller.js";



const router = Router();

router.post(
    "/",
    authMiddleware,
    createDocument
);

router.get(
    "/",
    authMiddleware,
    getDocuments
);

router.get(
    "/:id",
    authMiddleware,
    getDocument
);

router.patch(
    "/:id",
    authMiddleware,
    renameDocument
);

router.put(
  "/:id/content",
  authMiddleware,
  updateDocumentContent
);

router.post(
  "/:id/share",
  authMiddleware,
  shareDocument
);

router.delete(
  "/:id",
  authMiddleware,
  deleteDocument
);

export default router;