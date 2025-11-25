import { Request, Response } from "express";
import { RouteCollection } from "../models/RoutesModel";

export const GetPopularRoutes = async (req: Request, res: Response) => {
  try {
    // Récupérer les 6 trajets les plus populaires
    const popularRoutes = await RouteCollection.find({})
      .sort({ popularity: -1 })
      .limit(6);

    res.status(200).json({ 
      success: true, 
      data: popularRoutes 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      message: "Erreur lors de la récupération des trajets populaires" 
    });
  }
};