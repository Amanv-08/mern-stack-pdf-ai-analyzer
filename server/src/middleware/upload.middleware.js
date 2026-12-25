import multer from "multer";
import path from "path";

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();

    if (file.mimetype === "application/pdf" && extension === ".pdf") {
        return cb(null, true);
    }

    const error = new Error("Only PDF files are allowed");
    error.statusCode = 400;

    cb(error);
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
    },
});

export default upload;