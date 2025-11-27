import mongoose from "mongoose";
import { Schema } from "mongoose";
import type IUser from "../types/User.js";

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["admin", "user"], default: "user" },
});

const User = mongoose.model("user", userSchema);

export default User;
