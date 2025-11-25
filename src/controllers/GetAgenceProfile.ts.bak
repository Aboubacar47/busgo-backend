import { Request, Response } from "express";
import { AgencieCollection } from "../models/AgenciesModel";

// Obtenir le profil d'une agence
export const GetAgencyProfile = async (req: Request, res: Response) => {
  try {
    const { aid } = req.params;
    const agency = await AgencieCollection.findById(aid);
    if (!agency) return res.status(404).json({ success: false, message: "Agence introuvable" });
    return res.status(200).json({ success: true, data: agency });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};
