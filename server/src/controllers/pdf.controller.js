
import { extractPDFText } from "../services/pdf.service.js";
import { createChunks } from "../services/chunk.service.js";

export const uploadPDF = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a PDF file",
            });
        }

        const pdfData = await extractPDFText(req.file.buffer);

        if (!pdfData.text.trim()) {
            return res.status(422).json({
                success: false,
                message: "No readable text found in this PDF.",
            });
        }

        const chunks = createChunks(pdfData.pages);

        return res.status(200).json({
            success: true,
            message: "PDF processed and chunked successfully",

            file: {
                originalName: req.file.originalname,
                size: req.file.size,
                totalPages: pdfData.totalPages,
            },

            totalChunks: chunks.length,
            chunks,
        });
    } catch (error) {
        next(error);
    }
};
