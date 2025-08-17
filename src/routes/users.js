import { Router } from "express";
import { listUsers, getUser, createUser, updateUser, deleteUser, exportCsv } from "../controllers/usersController.js";

const r = Router();

r.get("/", listUsers);          // ?page=&limit=&search=
r.get("/export", exportCsv);    // ?search=
r.get("/:id", getUser);
r.post("/", createUser);
r.put("/:id", updateUser);
r.delete("/:id", deleteUser);

export default r;