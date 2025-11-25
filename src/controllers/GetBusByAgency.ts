import { Request, Response } from "express";
import { BusCollection } from "../models/BusModel";

export const GetBusByAgency = async (req: Request, res: Response): Promise<void> => {
  try {
    const { agencyId } = req.params;

    if (!agencyId) {
      res.status(400).json({
        success: false,
        message: "agencyId manquant"
      });
      return;
    }

    // Récupération des bus appartenant à l'agence
    const buses = await BusCollection.find({ agencyId }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: buses.length,
      data: buses
    });

  } catch (error) {
    console.error("Erreur GetBusByAgency :", error);

    res.status(500).json({
      success: false,
      message: "Erreur serveur lors de la récupération des bus"
    });
  }
};
