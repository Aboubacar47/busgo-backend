import { Request, Response } from "express";
import { AgencieCollection } from "../models/AgenciesModel";
import bcrypt from "bcryptjs";
import { sendAdminVerificationEmail } from "../services/emailService";

export const AddAgency = async (req: Request, res: Response) => {
  try {
    const { name, address, phone, email, password, firebaseUid, role } = req.body;

    if (!name || !email || !role) {
      return res.status(400).json({ success: false, message: "name, email et role sont requis" });
    }
    if (!firebaseUid && !password) {
      return res.status(400).json({ success: false, message: "firebaseUid ou password requis" });
    }

    const existingAgency = await AgencieCollection.findOne({ email });
    if (existingAgency) return res.status(409).json({ success: false, message: "Email déjà utilisé" });

    if (firebaseUid) {
      const existingFirebase = await AgencieCollection.findOne({ firebaseUid });
      if (existingFirebase) return res.status(409).json({ success: false, message: "Compte Firebase déjà utilisé" });
    }

    const hashedPassword = password ? await bcrypt.hash(password, 10) : undefined;

    const newAgency = new AgencieCollection({
      name,
      address,
      phone,
      email,
      password: hashedPassword,
      role,
      firebaseUid: firebaseUid || undefined,
      status: "pending"
      // verificationToken est généré automatiquement par le schema
    });

    const savedAgency = await newAgency.save();

    // Envoi email à l'admin
    await sendAdminVerificationEmail(savedAgency);

    return res.status(201).json({
      success: true,
      message: "Agence créée avec succès. Email de validation envoyé à l'admin.",
      data: savedAgency
    });

  } catch (error: any) {
    console.error("Erreur lors de l'ajout de l'agence:", error);
    if (error.code === 11000) return res.status(409).json({ success: false, message: 'Email ou firebaseUid déjà utilisé' });
    return res.status(500).json({ success: false, message: "Erreur lors de l'ajout de l'agence." });
  }
};
