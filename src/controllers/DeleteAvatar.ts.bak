import { Request, Response } from "express"; // ton modèle User
import { UsersCollection } from "../models/usermodel";

/**
 * Supprimer l'avatar d'un utilisateur
 */
export const deleteAvatar = async (req: Request, res: Response) => {
  const { uid } = req.params;

  if (!uid) {
    return res.status(400).json({ success: false, message: "UID requis" });
  }

  try {
    // Mettre l'avatar à null dans la DB
    const user = await UsersCollection.findOneAndUpdate(
      { uid },
      { avatarUrl: null },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ success: false, message: "Utilisateur non trouvé" });
    }

    return res.json({ success: true, message: "Avatar supprimé", avatarUrl: null });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};
