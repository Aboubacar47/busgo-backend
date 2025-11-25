import { Request, Response } from "express";
import { UsersCollection } from "../models/usermodel";

export const GetUserProfile = async (req: Request, res: Response) => {
  try {
    const { uid } = req.params;

    if (!uid) {
      return res.status(400).json({ 
        success: false, 
        message: "UID manquant" 
      });
    }

    // Chercher par Firebase UID (champ uid dans MongoDB)
    const user = await UsersCollection.findOne({ uid })
      .select("-password") // Exclure le mot de passe
      .lean();

    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "Utilisateur introuvable" 
      });
    }

    return res.status(200).json({ 
      success: true, 
      data: user 
    });

  } catch (error) {
    console.error("GetUserProfile error:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Erreur serveur lors de la récupération du profil" 
    });
  }
};