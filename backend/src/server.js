import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import notesRoutes from "./notesRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middelware/rateLimiter.js";

dotenv.config();

// console.log("URL:", process.env.UPSTASH_REDIS_REST_URL);
// console.log("TOKEN:", process.env.UPSTASH_REDIS_REST_TOKEN ? "SET" : "MISSING");

const app = express();
const PORT = process.env.PORT || 5001;

// middleWare
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());
app.use(rateLimiter);

// app.use((req,res,next) => {
//     console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
//     next();
// })

app.use("/api/notes", notesRoutes);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server started on PORT:", PORT);
    });
});


