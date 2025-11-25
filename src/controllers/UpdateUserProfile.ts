import { Request, Response } from "express";
import { UsersCollection } from "../models/usermodel";

export const UpdateUserProfile = async (req: Request, res: Response) => {
  try {
    const { uid } = req.params;
    const { name, tel, avatarUrl } = req.body;

    if (!uid) {
      return res.status(400).json({ 
        success: false, 
        message: "UID manquant" 
      });
    }

    // Validation des données
    if (!name || name.trim().length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: "Le nom est requis" 
      });
    }

    // Trouver l'utilisateur
    const user = await UsersCollection.findOne({ uid });

    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "Utilisateur introuvable" 
      });
    }

    // Mise à jour des champs modifiables uniquement
    user.name = name.trim();
    if (tel !== undefined) user.tel = tel.trim();
    if (avatarUrl !== undefined) user.avatarUrl = avatarUrl;
    user.updatedAt = new Date();

    await user.save();

    // Retourner l'utilisateur mis à jour sans le mot de passe
    const updatedUser = user.toObject();
    delete updatedUser.password;

    return res.status(200).json({ 
      success: true, 
      message: "Profil mis à jour avec succès",
      data: updatedUser 
    });

  } catch (error) {
    console.error("UpdateUserProfile error:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Erreur lors de la mise à jour du profil" 
    });
  }
};