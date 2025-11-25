import { model, Schema } from "mongoose";
import bcrypt from "bcrypt";
import { IAdmin } from "../types";

const AdminSchema = new Schema<IAdmin>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
}, { timestamps: true });

AdminSchema.pre("save", async function(next) {
    const admin = this;
    if (!admin.isModified("password")) return next();
    const salt = await bcrypt.genSalt(10);
    admin.password = await bcrypt.hash(admin.password, salt);
    next();
});

AdminSchema.methods.comparePassword = async function(candidatePassword: string) {
    return bcrypt.compare(candidatePassword, this.password);
};

export const AdminsCollection = model<IAdmin>("Admin", AdminSchema);
