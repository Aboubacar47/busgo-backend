import { Request, Response } from "express";
import { RouteCollection } from "../models/RoutesModel";

export const DeleteRoute = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { agency } = req.body;

    if (!id || !agency) {
      return res.status(400).json({ success: false, message: "ID du trajet ou agencyId manquant" });
    }

    const route = await RouteCollection.findOne({ _id: id, agency: agency });
    if (!route) {
      return res.status(404).json({ success: false, message: "Trajet non trouvé ou non autorisé" });
    }

    await route.deleteOne();

    return res.status(200).json({ success: true, message: "Trajet supprimé avec succès" });
  } catch (error) {
    console.error("Erreur DeleteRoute:", error);
    return res.status(500).json({ success: false, message: "Erreur lors de la suppression du trajet" });
  }
};
