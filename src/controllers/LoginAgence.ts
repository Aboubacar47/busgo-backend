import { Request, Response } from "express";
import { AgencieCollection } from "../models/AgenciesModel";
import bcrypt from "bcryptjs";

export const LoginAgence = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email et mot de passe requis" });
    }

    const agency = await AgencieCollection.findOne({ email });
    if (!agency) {
      return res.status(404).json({ success: false, message: "Agence non trouvée" });
    }

    // Vérifier le mot de passe
    if (!agency.password || !(await bcrypt.compare(password, agency.password))) {
      return res.status(401).json({ success: false, message: "Mot de passe incorrect" });
    }

    // Retourner les infos pour le frontend
    return res.status(200).json({
      success: true,
      data: {
        _id: agency._id,
        name: agency.name,
        email: agency.email,
        role: agency.role,
        firebaseUid: agency.firebaseUid || null,
      },
    });

  } catch (error: any) {
    console.error("Erreur login agence:", error);
    return res.status(500).json({ success: false, message: "Erreur serveur lors de la connexion agence" });
  }
};
