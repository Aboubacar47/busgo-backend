import { Request, Response } from "express";
import { RouteCollection } from "../models/RoutesModel";

export const RoutesList = async (req: Request, res: Response) => {
  try {
    const { agencyId } = req.params;

    if (!agencyId) {
      return res.status(400).json({ success: false, message: "agencyId manquant" });
    }

    const routes = await RouteCollection.find({ agency: agencyId }).populate('agency');

    if (!routes || routes.length === 0) {
      return res.status(200).json({ success: true, data: [], message: "Pas de trajets trouvés pour cette agence" });
    }

    return res.status(200).json({ success: true, data: routes });
  } catch (error) {
    console.error("Erreur RoutesList:", error);
    return res.status(500).json({ success: false, message: "Erreur lors de la récupération des trajets" });
  }
};
