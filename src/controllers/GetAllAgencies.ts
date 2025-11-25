import { Request, Response } from "express";
import { AgencieCollection } from "../models/AgenciesModel";

export const getAllAgencies = async (req: Request, res: Response) => {
  try {
    const agencies = await AgencieCollection.find({ role: "agence", status: "approved" });

    return res.json({
      success: true,
      data: agencies
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};