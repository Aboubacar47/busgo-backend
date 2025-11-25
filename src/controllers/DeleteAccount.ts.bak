import { Request, Response } from "express";
import { UsersCollection } from "../models/usermodel";
import bcrypt from "bcrypt"

export const DeleteAccount = async (req: Request, res: Response) => {
  try {
    const { uid } = req.params;
    const { password } = req.body; // Confirmer avec le mot de passe

    if (!uid) {
      return res.status(400).json({ 
        success: false, 
        message: "UID manquant" 
      });
    }

    const user = await UsersCollection.findOne({ uid });

    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "Utilisateur introuvable" 
      });
    }

    // Vérifier le mot de passe si fourni
    if (password && user.password) {
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ 
          success: false, 
          message: "Mot de passe incorrect" 
        });
      }
    }

    // Supprimer l'utilisateur
    await UsersCollection.deleteOne({ uid });

    return res.status(200).json({ 
      success: true, 
      message: "Compte supprimé avec succès" 
    });

  } catch (error) {
    console.error("DeleteAccount error:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Erreur lors de la suppression du compte" 
    });
  }
};