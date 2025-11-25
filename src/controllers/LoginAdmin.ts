import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { AdminsCollection } from "../models/AdminModel";

export const LoginAdmin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email et mot de passe requis" });
    }

    // Vérifier si l'admin existe
    const admin = await AdminsCollection.findOne({ email });
    if (!admin) {
      return res.status(404).json({ message: "Admin non trouvé" });
    }

    // Vérifier le mot de passe
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Mot de passe incorrect" });
    }

    // Générer JWT
    const token = jwt.sign(
      { id: admin._id, email: admin.email },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "2h" }
    );

    //Retourner infos admin + token
    res.status(200).json({
      message: "ok",
      data: {
        name: admin.name,
        email: admin.email,
        token
      }
    });

  } catch (error) {
    console.error("Erreur LoginAdmin:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};
