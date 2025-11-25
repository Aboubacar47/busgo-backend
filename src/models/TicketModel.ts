import { model, Schema, Types } from "mongoose";
import { TicketType } from "../types/index";

const TicketSchema = new Schema<TicketType>({
  userId: { type: Types.ObjectId, ref: "Users", required: true },
  agencyId: { type: Types.ObjectId, ref: "AgenciesList", required: true },
  routeId: { type: Types.ObjectId, ref: "Routes", required: true },
  seatNumber: { type: String, required: true },
  paymentStatus: { type: String, enum: ["pending", "paid", "cancelled"], default: "pending" },
  ticketCode: { type: String, required: true, unique: true },
  pdfUrl: { type: String },
  whatsappStatus: { type: String, enum: ["sent", "failed"], default: "failed" },
  notificationStatus: { type: String, enum: ["sent", "pending"], default: "pending" },
  createdAt: { type: Date, default: Date.now }
});

export const TicketCollection = model("Tickets", TicketSchema);
