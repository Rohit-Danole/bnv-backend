import User from "../models/User.js";
import { Parser } from "json2csv";

export async function listUsers(req, res, next) {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 10, 100);
    const search = (req.query.search || "").trim();

    const filter = search ? {
      $or: [
        { firstName: new RegExp(search, "i") },
        { lastName: new RegExp(search, "i") },
        { email: new RegExp(search, "i") }
      ]
    } : {};

    const [data, total] = await Promise.all([
      User.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      User.countDocuments(filter)
    ]);

    res.json({
      data,
      pagination: { page, limit, totalItems: total, totalPages: Math.ceil(total / limit) }
    });
  } catch (err) { next(err); }
}

export async function getUser(req, res, next) {
  try {
    const found = await User.findById(req.params.id);
    if (!found) return res.status(404).json({ message: "User not found" });
    res.json(found);
  } catch (err) { next(err); }
}

export async function createUser(req, res, next) {
  try {
    const created = await User.create(req.body);
    res.status(201).json(created);
  } catch (err) { next(err); }
}

export async function updateUser(req, res, next) {
  try {
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: "User not found" });
    res.json(updated);
  } catch (err) { next(err); }
}

export async function deleteUser(req, res, next) {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "User not found" });
    res.status(204).end();
  } catch (err) { next(err); }
}

export async function exportCsv(req, res, next) {
  try {
    const search = (req.query.search || "").trim();
    const filter = search ? {
      $or: [
        { firstName: new RegExp(search, "i") },
        { lastName: new RegExp(search, "i") },
        { email: new RegExp(search, "i") }
      ]
    } : {};

    const data = await User.find(filter).lean();
    const fields = ["firstName", "lastName", "email", "phone", "role", "status", "address", "createdAt", "updatedAt"];
    const parser = new Parser({ fields });
    const csv = parser.parse(data);

    res.header("Content-Type", "text/csv");
    res.attachment("users.csv");
    res.send(csv);
  } catch (err) { next(err); }
}