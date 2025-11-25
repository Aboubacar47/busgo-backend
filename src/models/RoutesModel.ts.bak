import mongoose, { Schema, Document, Types } from "mongoose";
import { BookingCollection } from "./BookingModel"; // on importera après la création du BookingModel
import { RouteType } from "../types/index";

export interface IRouteDocument extends RouteType, Document {
  updatePopularity: () => Promise<void>;
}

const RouteSchema = new Schema<IRouteDocument>({
  departure: { type: String, required: true },
  arrival: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  price: { type: Number, required: true },
  agency: { type: Schema.Types.ObjectId, ref: "AgenciesList", required: true },
  seats: { type: Number, required: true },
  busType: { type: String },
  duration: { type: String },
  statut: { type: String, default: "active" },
  bookingsCount: { type: Number, default: 0 },
  popularity: { type: Number, default: 0 },
}, { timestamps: true });

// Fonction pour mettre à jour la popularité
RouteSchema.methods.updatePopularity = async function () {
  const routeId = this._id;
  const bookingsCount = await BookingCollection.countDocuments({
    route: routeId,
    status: { $in: ["pending", "confirmed"] },
  });
  this.bookingsCount = bookingsCount;
  this.popularity = bookingsCount; // ou une formule plus complexe si besoin
  await this.save();
};

export const RouteCollection = mongoose.model<IRouteDocument>("Routes", RouteSchema);
