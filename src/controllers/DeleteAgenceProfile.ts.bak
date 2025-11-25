import { Request, Response } from "express";
import { AgencieCollection } from "../models/AgenciesModel";
import path from "path";
import fs from "fs";

// Supprimer avatar
export const DeleteAgencyAvatar = async (req: Request, res: Response) => {
  try {
    const { aid } = req.params;
    const agency = await AgencieCollection.findById(aid);
    if (!agency) return res.status(404).json({ success: false, message: "Agence introuvable" });

    if (agency.avatarUrl) {
      const filePath = path.join(__dirname, "../uploads", path.basename(agency.avatarUrl));
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      agency.avatarUrl = "";
      agency.updatedAt = new Date();
      await agency.save();
    }

    return res.status(200).json({ success: true, message: "Avatar supprimé", data: agency });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Erreur lors de la suppression" });
  }
};
