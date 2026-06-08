import { Request, Response } from "express";
import fs from "fs/promises";
import path from "node:path";
import { marked } from "marked";

import { prisma } from "../config/prisma.js";

const TEXT_EXTENSIONS = new Set([
  ".c",
  ".conf",
  ".cpp",
  ".cs",
  ".css",
  ".csv",
  ".go",
  ".html",
  ".java",
  ".js",
  ".json",
  ".jsx",
  ".log",
  ".md",
  ".php",
  ".prisma",
  ".py",
  ".rb",
  ".rs",
  ".sql",
  ".ts",
  ".tsx",
  ".txt",
  ".xml",
  ".yaml",
  ".yml",
]);

const MAX_EMBEDDED_FILE_BYTES = 8 * 1024 * 1024;
const PUBLIC_API_URL = process.env.PUBLIC_API_URL ?? "http://localhost:3001";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getFileExtension(filename: string) {
  const dotIndex = filename.lastIndexOf(".");

  if (dotIndex === -1) {
    return "";
  }

  return filename.slice(dotIndex).toLowerCase();
}

function isProbablyText(buffer: Buffer, mimetype: string, filename: string) {
  if (mimetype.startsWith("text/")) {
    return true;
  }

  const extension = getFileExtension(filename);

  if (TEXT_EXTENSIONS.has(extension)) {
    return true;
  }

  const sample = buffer.subarray(0, Math.min(buffer.length, 4096));

  if (sample.includes(0)) {
    return false;
  }

  if (sample.length === 0) {
    return true;
  }

  const controlCharacterCount = [...sample].filter((byte) => {
    return byte < 32 && ![9, 10, 13].includes(byte);
  }).length;

  return controlCharacterCount / sample.length < 0.08;
}

function formatBytes(bytes: number) {
  if (bytes === 0) {
    return "0 B";
  }

  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);

  return `${(bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}

function getStoredFileUrl(file: Express.Multer.File) {
  const encodedFilename = encodeURIComponent(file.filename);
  const encodedOriginalName = encodeURIComponent(file.originalname);

  return `${PUBLIC_API_URL}/upload/files/${encodedFilename}?name=${encodedOriginalName}`;
}

async function createContentFromUpload(file: Express.Multer.File) {
  const buffer = await fs.readFile(file.path);
  const originalName = escapeHtml(file.originalname);
  const mimetype = escapeHtml(file.mimetype || "application/octet-stream");
  const size = formatBytes(file.size);
  const isTextFile = isProbablyText(buffer, file.mimetype, file.originalname);
  const extension = getFileExtension(file.originalname);
  const storedFileUrl = escapeHtml(getStoredFileUrl(file));

  if (isTextFile) {
    const text = buffer.toString("utf-8");

    if (extension === ".md") {
      const html = await marked.parse(text);
      return {
        content: `<h1>${originalName}</h1>${html}`,
        keepFile: false,
      };
    }

    return {
      content: [
        `<h1>${originalName}</h1>`,
        `<p><strong>Imported text file</strong> · ${mimetype} · ${size}</p>`,
        `<pre><code>${escapeHtml(text)}</code></pre>`,
      ].join(""),
      keepFile: false,
    };
  }

  if (file.size > MAX_EMBEDDED_FILE_BYTES) {
    return {
      content: [
        `<h1>${originalName}</h1>`,
        "<p><strong>File attached.</strong></p>",
        `<p>This file is ${size}, so DraftFlow kept the original file as an attachment instead of embedding it in the editor document.</p>`,
        `<p><a href="${storedFileUrl}">Open original file</a></p>`,
        `<blockquote>${mimetype} · ${size}</blockquote>`,
      ].join(""),
      keepFile: true,
    };
  }

  const dataUrl = `data:${file.mimetype || "application/octet-stream"};base64,${buffer.toString("base64")}`;

  if (file.mimetype.startsWith("image/")) {
    return {
      content: [
        `<h1>${originalName}</h1>`,
        `<p><strong>Image upload</strong> · ${mimetype} · ${size}</p>`,
        `<img src="${dataUrl}" alt="${originalName}" />`,
        `<p><a href="${storedFileUrl}">Open original image</a></p>`,
      ].join(""),
      keepFile: true,
    };
  }

  if (file.mimetype.startsWith("audio/")) {
    return {
      content: [
        `<h1>${originalName}</h1>`,
        `<p><strong>Audio upload</strong> · ${mimetype} · ${size}</p>`,
        `<p><a href="${storedFileUrl}">Open audio file</a></p>`,
      ].join(""),
      keepFile: true,
    };
  }

  if (file.mimetype.startsWith("video/")) {
    return {
      content: [
        `<h1>${originalName}</h1>`,
        `<p><strong>Video upload</strong> · ${mimetype} · ${size}</p>`,
        `<p><a href="${storedFileUrl}">Open video file</a></p>`,
      ].join(""),
      keepFile: true,
    };
  }

  if (file.mimetype === "application/pdf") {
    return {
      content: [
        `<h1>${originalName}</h1>`,
        `<p><strong>PDF upload</strong> · ${mimetype} · ${size}</p>`,
        `<p><a href="${storedFileUrl}">Open PDF</a></p>`,
      ].join(""),
      keepFile: true,
    };
  }

  return {
    content: [
      `<h1>${originalName}</h1>`,
      `<p><strong>File upload</strong> · ${mimetype} · ${size}</p>`,
      `<p><a href="${storedFileUrl}">Open original file</a></p>`,
    ].join(""),
    keepFile: true,
  };
}

export const downloadUploadedFile = async (req: Request, res: Response) => {
  const filenameParam = req.params.filename;
  const filename = path.basename(
    Array.isArray(filenameParam) ? filenameParam[0] : filenameParam
  );
  const originalName =
    typeof req.query.name === "string" && req.query.name.trim()
      ? req.query.name
      : filename;

  return res.download(path.resolve("uploads", filename), originalName);
};

export const importDocument = async (
  req: Request,
  res: Response
) => {
  let keepUploadedFile = false;

  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    const uploadedContent = await createContentFromUpload(req.file);

    const document =
      await prisma.document.create({
        data: {
          title: req.file.originalname,
          content: uploadedContent.content,
          ownerId: req.user!.userId,
        },
      });

    keepUploadedFile = uploadedContent.keepFile;

    return res.status(201).json(document);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Import failed",
    });
  } finally {
    if (req.file?.path && !keepUploadedFile) {
      await fs.rm(req.file.path, {
        force: true,
      });
    }
  }
};
