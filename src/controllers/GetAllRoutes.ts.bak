import { Request, Response } from "express";
import { RouteCollection } from "../models/RoutesModel";

export const GetAllRoutes = async (req: Request, res: Response) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const routes = await RouteCollection.find({
      date: { $gte: today },
      statut: "actif",
      seats: { $gt: 0 }
    })
    .populate("agency", "name phone email ville")
    .sort({ date: 1, time: 1 })
    .lean();

    return res.status(200).json({
      success: true,
      count: routes.length,
      data: routes
    });
  } catch (error) {
    console.error("GetAllRoutes:", error);
    return res.status(500).json({
      success: false,
      message: "Erreur serveur"
    });
  }
};