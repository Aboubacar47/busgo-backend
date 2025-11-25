import { Request, Response } from "express";
import { RouteCollection } from "../models/RoutesModel";

export const getAgencyTrajets = async (req: Request, res: Response) => {
  try {
    const { agencyId } = req.params;

    const trajets = await RouteCollection.find({ agency: agencyId })
      .populate("agency");

    return res.json({
      success: true,
      data: trajets
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};
