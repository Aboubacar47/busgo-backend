// models/ReservationModel.ts
import mongoose, { Schema, Document } from "mongoose";
import { IReservation } from "../types";

const ReservationSchema = new Schema<IReservation>(
  {
    clientId: { type: String, required: true },
    agencyId: { type: String, required: true },
    routeId: { type: String, required: true },
    seats: { type: Number, required: true, min: 1 },
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "refunded"],
      default: "pending",
    },
    //NOUVEAU CHAMP
    clientInfo: {
      fullName: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      whatsapp: { type: String, required: true },
      emergencyContact: { type: String },
      idNumber: { type: String },
    },
  },
  { timestamps: true }
);

export const ReservationModel = mongoose.model<IReservation>("Reservation", ReservationSchema);