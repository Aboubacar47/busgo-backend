import { Request, Response } from "express";
import { RouteCollection } from "../models/RoutesModel";

export const GetRouteDetails = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const route = await RouteCollection.findById(id)
      .populate("agency", "name phone email ville address description")
      .lean();

    if (!route) {
      return res.status(404).json({
        success: false,
        message: "Trajet introuvable"
      });
    }

    return res.status(200).json({
      success: true,
      data: route
    });
  } catch (error) {
    console.error("GetRouteDetails:", error);
    return res.status(500).json({
      success: false,
      message: "Erreur serveur"
    });
  }
};