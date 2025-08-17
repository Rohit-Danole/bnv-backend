import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, required: true, trim: true },
  role: { type: String, enum: ["Admin", "Editor", "Viewer"], default: "Viewer" },
  status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
  address: { type: String, default: "" }
}, { timestamps: true });

UserSchema.index({ firstName: "text", lastName: "text", email: "text" });

export default mongoose.model("User", UserSchema);