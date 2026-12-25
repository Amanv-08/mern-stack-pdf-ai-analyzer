
import { extractPDFText } from "../services/pdf.service.js";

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
                message: "No readable text found in this PDF. It may be scanned.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "PDF uploaded and processed successfully",

            file: {
                originalName: req.file.originalname,
                size: req.file.size,
                totalPages: pdfData.totalPages,
            },

            extractedText: pdfData.text,
        });
    } catch (error) {
        next(error);
    }
};
