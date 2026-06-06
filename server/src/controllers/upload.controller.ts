import { Request, Response } from "express";
import fs from "fs/promises";

import { prisma } from "../config/prisma.js";

export const importDocument = async (
  req: Request,
  res: Response
) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    const content = await fs.readFile(
      req.file.path,
      "utf-8"
    );

    const document =
      await prisma.document.create({
        data: {
          title: req.file.originalname,
          content,
          ownerId: req.user!.userId,
        },
      });

    return res.status(201).json(document);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Import failed",
    });
  }
};

