import { Request, Response } from "express";
import { BusCollection } from "../models/BusModel";

export const UpdateBus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const { numero, capacite, etat } = req.body;

    const updated = await BusCollection.findByIdAndUpdate(
      id,
      { numero, capacite, etat },
      { new: true }
    );

    if (!updated) {
      res.status(404).json({ success: false, message: "Bus introuvable" });
      return;
    }

    res.json({ success: true, data: updated });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Erreur lors de la mise à jour" });
  }
};
