import { model, Schema } from "mongoose"
import { BusType } from "../types";

const BusSchema = new Schema<BusType>({
    agencyId: { type: String, required: true},
    numero: { type: String, required: true, unique: true, trim: true },
    capacite: { type: Number, required: true },
    etat: { type: String, required: false, default: "actif", enum: ["actif", "maintenance", "hors service"] }
}) 

export const BusCollection = model("Buses", BusSchema);