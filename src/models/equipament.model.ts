import type IEquipment from "../types/Equipment.js";
import mongoose from "mongoose";
import { Schema } from "mongoose";

const equipmentSchema = new Schema<IEquipment>({
  name: { type: String, required: true },
  type: {
    type: String,
    enum: ["laptop", "desktop", "monitor", "printer", "server", "other"],
    required: true,
  },
  status: {
    type: String,
    enum: ["disponible", "mantenimiento", "retirado"],
    required: true,
  },
  specifications: {
    processor: { type: String },
    ram: { type: String },
    storage: { type: String },
    screenSize: { type: String },
  },
  assignedTo: { type: Schema.ObjectId, ref: "user", required: false },
  notes: { type: String, required: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

const Equipment = mongoose.model("equipment", equipmentSchema);

export default Equipment;
