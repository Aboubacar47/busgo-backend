import { Request, Response } from "express";
import { UsersCollection } from "../models/usermodel";

export const UploadAvatar = async (req: Request, res: Response) => {
  try {
    const { uid } = req.params;
    const { avatarUrl } = req.body; // Peut être une URL (upload) ou "" (suppression)

    // ---- Vérification UID obligatoire ----
    if (!uid) {
      return res.status(400).json({
        success: false,
        message: "UID requis"
      });
    }

    // ---- Vérifier si l'utilisateur existe ----
    const user = await UsersCollection.findOne({ uid });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Utilisateur introuvable"
      });
    }

    // ---- Suppression de l'avatar ----
    if (avatarUrl === "") {
      user.avatarUrl = "";
      user.updatedAt = new Date();
      await user.save();

      return res.status(200).json({
        success: true,
        message: "Avatar supprimé",
        data: { avatarUrl: "" }
      });
    }

    // ---- Validation upload ----
    if (!avatarUrl) {
      return res.status(400).json({
        success: false,
        message: "URL de l'avatar invalide"
      });
    }

    // ---- Mise à jour de l'avatar ----
    user.avatarUrl = avatarUrl;
    user.updatedAt = new Date();
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Avatar mis à jour",
      data: { avatarUrl: user.avatarUrl }
    });

  } catch (error) {
    console.error("UploadAvatar error:", error);

    return res.status(500).json({
      success: false,
      message: "Erreur lors du traitement de l'avatar"
    });
  }
};
