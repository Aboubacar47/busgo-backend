import { Request, Response } from "express";
import { RouteCollection } from "../models/RoutesModel";

export const UpdateRoute = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { agency, ...updateData } = req.body;

    if (!id || !agency) {
      return res.status(400).json({ success: false, message: "ID du trajet ou agencyId manquant" });
    }

    const updatedRoute = await RouteCollection.findOneAndUpdate(
      { _id: id, agency: agency },
      updateData,
      { new: true }
    );

    if (!updatedRoute) {
      return res.status(404).json({ success: false, message: "Trajet non trouvé ou non autorisé" });
    }

    return res.status(200).json({ success: true, data: updatedRoute, message: "Trajet mis à jour avec succès" });
  } catch (error) {
    console.error("Erreur UpdateRoute:", error);
    return res.status(500).json({ success: false, message: "Erreur lors de la mise à jour du trajet" });
  }
};
