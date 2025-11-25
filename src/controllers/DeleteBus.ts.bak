import { Request, Response } from "express";
import { BusCollection } from "../models/BusModel";

export const DeleteBus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const deleted = await BusCollection.findByIdAndDelete(id);

    if (!deleted) {
      res.status(404).json({ success: false, message: "Bus introuvable" });
      return;
    }

    res.json({
      success: true,
      message: "Bus supprimé avec succès"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Erreur lors de la suppression" });
  }
};
