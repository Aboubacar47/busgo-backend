import { Request, Response } from "express";
import { BusCollection } from "../models/BusModel";
import { AgencieCollection } from "../models/AgenciesModel";
import mongoose from "mongoose";

export const CreateBus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { numero, capacite, etat, agencyId } = req.body;

    if (!numero || capacite == null || !agencyId) {
      res.status(400).json({
        success: false,
        message: "Données manquantes : numero, capacite ou agencyId"
      });
      return;
    }

    // Vérifier que l'agence existe en utilisant l'_id MongoDB
    if (!mongoose.Types.ObjectId.isValid(agencyId)) {
      res.status(400).json({ success: false, message: "agencyId invalide" });
      return;
    }

    const agency = await AgencieCollection.findById(agencyId);
    if (!agency) {
      res.status(404).json({ success: false, message: "Agence introuvable" });
      return;
    }

    // Vérifier la duplication du numéro
    const exist = await BusCollection.findOne({ numero });
    if (exist) {
      res.status(409).json({ success: false, message: "Ce numéro de bus existe déjà" });
      return;
    }

    // Créer le bus avec l'_id de l'agence
    const newBus = new BusCollection({
      numero,
      capacite,
      etat,
      agencyId: agency._id
    });

    const savedBus = await newBus.save();

    res.status(201).json({
      message: "Bus créé avec succès",
      success: true,
      data: savedBus
    });
  } catch (error: any) {
    console.error("Erreur CreateBus:", error);
    res.status(500).json({
      success: false,
      message: "Erreur serveur lors de la création du bus"
    });
  }
};
