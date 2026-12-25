
import { PDFParse } from "pdf-parse";

export const extractPDFText = async (buffer) => {
    const parser = new PDFParse({
        data: buffer,
    });

    try {
        const result = await parser.getText();

        const pages = result.pages.map((page) => ({
            pageNumber: page.num,
            text: page.text,
        }));

        return {
            text: result.text,
            totalPages: result.total,
            pages,
        };
    } finally {
        await parser.destroy();
    }
};