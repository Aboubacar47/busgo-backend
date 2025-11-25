import { model, Schema } from "mongoose";
import { UsersType } from "../types";

const UsersSchema = new Schema<UsersType>({
  uid: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  role: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  tel: { type: String, required: false },
  status: { type: String, required: false, default: "active" },
  password: { type: String, required: false },
  avatarUrl: { type: String, required: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

UsersSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

export const UsersCollection = model("Users", UsersSchema);