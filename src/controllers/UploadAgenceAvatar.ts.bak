import { Request, Response } from "express";
import { AgencieCollection } from "../models/AgenciesModel";
import path from "path";
import fs from "fs";

// Upload avatar agence
export const UploadAgencyAvatar = async (req: Request & { file?: any }, res: Response) => {
  try {
    const { aid } = req.params;
    if (!req.file) return res.status(400).json({ success: false, message: "Fichier manquant" });

    const agency = await AgencieCollection.findById(aid);
    if (!agency) return res.status(404).json({ success: false, message: "Agence introuvable" });

    // Supprimer l'ancien avatar si existe
    if (agency.avatarUrl) {
      const oldPath = path.join(__dirname, "../uploads", path.basename(agency.avatarUrl));
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    agency.avatarUrl = `/uploads/${req.file.filename}`;
    agency.updatedAt = new Date();
    await agency.save();

    return res.status(200).json({ success: true, message: "Avatar mis à jour", data: agency });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Erreur lors de l'upload" });
  }
};