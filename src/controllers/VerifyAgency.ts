import { Request, Response } from "express";
import { AgencieCollection } from "../models/AgenciesModel";

export const verifyAgency = async (req: Request, res: Response) => {
  try {
    const { token } = req.params;

    // Chercher l'agence par token
    const agency = await AgencieCollection.findOne({ verificationToken: token });
    if (!agency) {
      return res.status(404).json({message: "Token invalide ou expiré"});
    }

    // Mettre à jour le statut
    agency.status = "pending";
    await agency.save();

    res.json({success: true, message: "Agence approuvée !"});
  } catch (error) {
    console.error(error);
    res.status(500).json({message: "Erreur serveur"});
  }
};
