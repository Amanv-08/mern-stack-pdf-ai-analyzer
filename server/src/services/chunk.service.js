
const CHUNK_SIZE = 500;
const CHUNK_OVERLAP = 100;

export const createChunks = (pages) => {
    const chunks = [];

    let chunkIndex = 0;

    for (const page of pages) {
        const text = page.text.trim();

        if (!text) continue;

        let start = 0;

        while (start < text.length) {
            const end = Math.min(start + CHUNK_SIZE, text.length);

            const chunkText = text.slice(start, end).trim();

            if (chunkText) {
                chunks.push({
                    chunkIndex,
                    pageNumber: page.pageNumber,
                    text: chunkText,
                });

                chunkIndex++;
            }

            if (end === text.length) break;

            start += CHUNK_SIZE - CHUNK_OVERLAP;
        }
    }

    return chunks;
};