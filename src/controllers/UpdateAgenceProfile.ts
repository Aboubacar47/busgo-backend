import { Request, Response } from "express";
import { AgencieCollection } from "../models/AgenciesModel";

// Mettre à jour le profil d'une agence
export const UpdateAgencyProfile = async (req: Request, res: Response) => {
  try {
    const { aid } = req.params;
    const { name, email, avatarUrl } = req.body;

    const agency = await AgencieCollection.findById(aid);
    if (!agency) return res.status(404).json({ success: false, message: "Agence introuvable" });

    if (name) agency.name = name.trim();
    if (email) agency.email = email.trim();
    if (avatarUrl) agency.avatarUrl = avatarUrl;

    agency.updatedAt = new Date();
    await agency.save();

    return res.status(200).json({ success: true, message: "Profil mis à jour", data: agency });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Erreur lors de la mise à jour" });
  }
};