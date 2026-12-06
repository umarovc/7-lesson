import "dotenv/config";
import express from "express";
import { Routes } from "./routes/routes.js";

const server = express();

server.use(express.json());
server.use("/api/v1", Routes());

const PORT = +process.env.PORT || 8080;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
