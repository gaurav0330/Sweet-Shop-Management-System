import express from "express";
import dotenv from "dotenv";

import cors from "cors";

import authRoutes from "./modules/auth/auth.routes";
import {errorHandler} from "./middleware/errorHandler"
// Testing sweetRoutes
import sweetsRoutes from "./modules/sweets/sweets.routes";

import inventoryRoutes from "./modules/inventory/inventory.routes";


dotenv.config();
const app = express();

app.use(express.json());

const allowedOrigins = process.env.FRONTEND_URL 
  ? process.env.FRONTEND_URL.split(',') 
  : ["http://localhost:5173"];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);


app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/api/auth", authRoutes);
app.use("/api/sweets", sweetsRoutes);

app.use("/api/sweets", inventoryRoutes);

app.use(errorHandler);

export default app;
