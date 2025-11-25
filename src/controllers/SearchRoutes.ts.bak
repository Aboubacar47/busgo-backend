import { Request, Response } from "express";
import { RouteCollection } from "../models/RoutesModel";

export const SearchRoutes = async (req: Request, res: Response) => {
  try {
    const { departure, arrival } = req.query;

    // Construction dynamique de la requête de recherche
    const query: any = {};

    if (departure) {
      query.departure = departure;
    }

    if (arrival) {
      query.arrival = arrival;
    }

    // Recherche avec les critères disponibles
    // Si aucun critère n'est fourni, retourne tous les trajets
    const routes = await RouteCollection.find(query);

    res.status(200).json({
      success: true,
      data: routes,
      count: routes.length
    });
  } catch (error) {
    console.error("Erreur recherche trajets:", error);
    res.status(500).json({
      success: false,
      message: "Erreur lors de la recherche des trajets"
    });
  }
};
