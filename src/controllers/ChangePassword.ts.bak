import { Request, Response } from "express";
import { UsersCollection } from "../models/usermodel";
import bcrypt from "bcrypt";

export const ChangePassword = async (req: Request, res: Response) => {
  try {
    const { uid } = req.params;
    const { currentPassword, newPassword } = req.body;

    if (!uid || !currentPassword || !newPassword) {
      return res.status(400).json({ 
        success: false, 
        message: "Tous les champs sont requis" 
      });
    }

    // Validation du nouveau mot de passe
    if (newPassword.length < 6) {
      return res.status(400).json({ 
        success: false, 
        message: "Le nouveau mot de passe doit contenir au moins 6 caractères" 
      });
    }

    const user = await UsersCollection.findOne({ uid });

    if (!user || !user.password) {
      return res.status(404).json({ 
        success: false, 
        message: "Utilisateur introuvable ou mot de passe non défini" 
      });
    }

    // Vérifier l'ancien mot de passe
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({ 
        success: false, 
        message: "Mot de passe actuel incorrect" 
      });
    }

    // Hasher et enregistrer le nouveau mot de passe
    user.password = await bcrypt.hash(newPassword, 10);
    user.updatedAt = new Date();
    await user.save();

    return res.status(200).json({ 
      success: true, 
      message: "Mot de passe modifié avec succès" 
    });

  } catch (error) {
    console.error("❌ ChangePassword error:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Erreur lors du changement de mot de passe" 
    });
  }
};