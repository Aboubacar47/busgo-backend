import mongoose, { Schema, Document } from "mongoose";
import { BookingType } from "../types/index";
import { RouteCollection } from "./RoutesModel";

export interface IBookingDocument extends Omit<BookingType, "_id">, Document {}

const BookingSchema = new Schema<IBookingDocument>({
  route: { type: Schema.Types.ObjectId, ref: "Routes", required: true },
  user: { type: Schema.Types.ObjectId, ref: "Users", required: true },
  seats: { type: Number, default: 1 },
  status: { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" },
  paymentStatus: { type: String, enum: ["pending", "paid", "failed"], default: "pending" },
  totalAmount: { type: Number, default: 0 },
  ticketCode: { type: String },
  pdfUrl: { type: String },
}, { timestamps: true });

// Après création d'une réservation
BookingSchema.post("save", async function(doc: IBookingDocument) {
  const route = await RouteCollection.findById(doc.route);
  if (route && route.updatePopularity) await route.updatePopularity();
});

// Après suppression d'une réservation via findOneAndDelete
BookingSchema.post("findOneAndDelete", async function(doc: IBookingDocument) {
  if (!doc) return;
  const route = await RouteCollection.findById(doc.route);
  if (route && route.updatePopularity) await route.updatePopularity();
});

export const BookingCollection = mongoose.model<IBookingDocument>("Bookings", BookingSchema);
