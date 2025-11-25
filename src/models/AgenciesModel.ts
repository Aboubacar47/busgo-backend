import { model, Schema } from "mongoose";
import {  AgenciesListType } from "../types/index"
import crypto from "crypto";

const AgenciesListSchema = new Schema<AgenciesListType>({
    name: {type: String, required: true},
    address: {type: String, required: false},
    phone: {type: String, required: false},
    email: {type: String, required: false},
    password: {type: String, required: false},
    role:{type: String, required: false},
    firebaseUid: { type: String, required: false, unique: true, sparse: true },
    status: { type: String, enum: ["pending","approved","rejected"], default: "pending" },
    avatarUrl: { type: String },
    verificationToken: { type: String, unique: true, sparse: true, default: () => crypto.randomBytes(32).toString("hex")},
},
{ timestamps: true }
)


export const AgencieCollection = model("AgenciesList", AgenciesListSchema);