import express from "express";
import cors from "cors";
import morgan from "morgan";
import usersRouter from "./routes/users.js";
import { errorHandler } from "./middlewares/error.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (_req, res) => res.json({ ok: true, service: "BNV MERN API" }));

app.use("/api/users", usersRouter);

app.use(errorHandler);
export default app;