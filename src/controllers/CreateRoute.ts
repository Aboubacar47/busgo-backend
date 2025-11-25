import { Request, Response } from "express";
import { RouteCollection } from "../models/RoutesModel";
import { AgencieCollection } from "../models/AgenciesModel";

export const CreateRoute = async (req: Request, res: Response) => {
  try {
    const { departure, arrival, date, time, price, agency, seats, busType, duration, statut } = req.body;

    if (!departure || !arrival || !date || !time || !price  || !seats) {
      return res.status(400).json({ success: false, message: "Tous les champs obligatoires doivent être remplis" });
    }

    // Vérifier que l'agence existe
    const agencyExist = await AgencieCollection.findById(agency);
    if (!agencyExist) {
      return res.status(404).json({ success: false, message: "Agence introuvable" });
    }

    const newRoute = new RouteCollection({
      departure,
      arrival,
      date,
      time,
      price,
      agency: agencyExist._id,
      seats,
      busType,
      duration,
      statut
    });

    await newRoute.save();

    return res.status(201).json({ success: true, data: newRoute, message: "ok" });
  } catch (error) {
    console.error("Erreur CreateRoute:", error);
    return res.status(500).json({ success: false, message: "Erreur lors de la création du trajet" });
  }
};
