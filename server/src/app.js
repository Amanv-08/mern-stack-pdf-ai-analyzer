import express from "express";
import cors from "cors";
import pdfRoutes from "./routes/pdf.routes.js";
import errorMiddleware from "./middleware/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/pdf", pdfRoutes);



app.use(errorMiddleware);

export default app;