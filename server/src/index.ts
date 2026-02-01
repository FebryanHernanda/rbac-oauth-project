import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import routes from "./routes";

dotenv.config();

const app = express();
const port = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Main Routes
app.use("/", routes);

app.listen(port, () => {
    console.log(`🚀 Server is running on http://localhost:${port}`);
});
