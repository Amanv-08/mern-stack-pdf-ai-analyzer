
import { FileUp } from "lucide-react";

function UploadButton() {
    return (
        <div>
            <button
                type="button"
                className="mt-10 inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-blue-600 px-9 py-4 text-base font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-200 hover:bg-blue-500 active:scale-[0.98]"
            >
                <FileUp size={21} />
                Upload PDF
            </button>

            <p className="mt-4 text-xs text-gray-500">
                PDF files only
            </p>
        </div>
    );
}

export default UploadButton;