
import { PDFParse } from "pdf-parse";

export const extractPDFText = async (buffer) => {
    const parser = new PDFParse({
        data: buffer,
    });

    try {
        const result = await parser.getText();

        return {
            text: result.text,
            totalPages: result.total,
        };
    } finally {
        await parser.destroy();
    }
};