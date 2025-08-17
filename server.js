import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import app from "./src/app.js";

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("❌ MONGODB_URI not set. Create a .env file based on .env.example");
  process.exit(1);
}

mongoose.connect(MONGODB_URI).then(() => {
  console.log("✅ MongoDB connected");
  app.listen(PORT, () => console.log(`✅ API listening on http://localhost:${PORT}`));
}).catch((err) => {
  console.error("❌ Mongo connection error:", err);
  process.exit(1);
});