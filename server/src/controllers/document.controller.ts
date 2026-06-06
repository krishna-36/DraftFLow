import { Request, Response } from "express";
import { prisma } from "../config/prisma.js";

export const createDocument = async (
    req: Request,
    res: Response
) => {
    try {
        const document = await prisma.document.create({
            data: {
                title: req.body.title || "Untitled Document",
                ownerId: req.user!.userId,
            },
        });

        return res.status(201).json(document);
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Failed to create document",
        });
    }
};

export const getDocuments = async (
    req: Request,
    res: Response
) => {
    try {
        const userId = req.user!.userId;

        const owned = await prisma.document.findMany({
            where: {
                ownerId: userId,
            },
            orderBy: {
                updatedAt: "desc",
            },
        });

        const shared = await prisma.document.findMany({
            where: {
                shares: {
                    some: {
                        userId,
                    },
                },
            },
            include: {
                owner: {
                    select: {
                        email: true,
                    },
                },
            },
            orderBy: {
                updatedAt: "desc",
            },
        });

        return res.json({
            owned,
            shared,
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Failed to fetch documents",
        });
    }
};

export const getDocument = async (
    req: Request,
    res: Response
) => {
    const documentId = req.params.id as string;
    const document = await prisma.document.findFirst({
        where: {
            id: req.params.id as string,
            OR: [
                {
                    ownerId: req.user!.userId,
                },
                {
                    shares: {
                        some: {
                            userId: req.user!.userId,
                        },
                    },
                },
            ],
        },
    });

    if (!document) {
        return res.status(404).json({
            message: "Document not found",
        });
    }

    return res.json(document);
};

export const updateDocumentContent = async (
    req: Request,
    res: Response
) => {
    try {
        const document = await prisma.document.findFirst({
            where: {
                id: req.params.id as string,
                ownerId: req.user!.userId,
            },
        });

        if (!document) {
            return res.status(404).json({
                message: "Document not found",
            });
        }

        const updatedDocument =
            await prisma.document.update({
                where: {
                    id: document.id,
                },
                data: {
                    content: req.body.content,
                },
            });

        return res.json(updatedDocument);
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Failed to update document",
        });
    }
};

export const renameDocument = async (
    req: Request,
    res: Response
) => {
    try {
        const document = await prisma.document.findFirst({
            where: {
                id: req.params.id as string,
                ownerId: req.user!.userId,
            },
        });

        if (!document) {
            return res.status(404).json({
                message: "Document not found",
            });
        }

        const updatedDocument =
            await prisma.document.update({
                where: {
                    id: document.id,
                },
                data: {
                    title: req.body.title,
                },
            });

        return res.json(updatedDocument);
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Failed to rename document",
        });
    }
};

export const shareDocument = async (
    req: Request,
    res: Response
) => {
    try {
        const { email } = req.body;

        const document = await prisma.document.findFirst({
            where: {
                id: req.params.id as string,
                ownerId: req.user!.userId,
            },
        });

        if (!document) {
            return res.status(404).json({
                message: "Document not found",
            });
        }

        const user = await prisma.user.findUnique({
            where: {
                email,
            },
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        const existingShare = await prisma.share.findUnique({
            where: {
                userId_documentId: {
                    userId: user.id,
                    documentId: document.id,
                },
            },
        });

        if (existingShare) {
            return res.status(400).json({
                message: "Document already shared",
            });
        }

        const share = await prisma.share.create({
            data: {
                userId: user.id,
                documentId: document.id,
            },
        });

        return res.status(201).json(share);
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Failed to share document",
        });
    }
};

