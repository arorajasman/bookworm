import express from "express";
import "dotenv/config";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";
import { connectDB } from "./lib/db.js";
import { specs, swaggerUi } from "./../swagger.js";

const app = express();

// Middleware to handle cors
app.use(cors());

// Middleware for parsing the JSON request body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// adding config for swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

// Registering routes
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);

// Starting the server
const PORT = process.env.SERVER_PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
});
