import { Request, Response } from "express";
import { RouteCollection } from "../models/RoutesModel";
import { AgencieCollection } from "../models/AgenciesModel";
import { ReservationModel } from "../models/ReservationModel";

export const GetReservationsForClient = async (req: Request, res: Response) => {
  try {
    const { clientId } = req.params;

    if (!clientId) {
      return res.status(400).json({ 
        success: false, 
        message: "clientId manquant" 
      });
    }

    const reservations = await ReservationModel.find({ clientId })
      .sort({ createdAt: -1 })
      .lean();

    // Populate les infos route et agence
    const populated = await Promise.all(
      reservations.map(async (r: any) => {
        const route = await RouteCollection.findById(r.routeId)
          .select("departure arrival date time price duration")
          .lean();
        
        const agency = await AgencieCollection.findById(r.agencyId)
          .select("name phone ville")
          .lean();

        return { ...r, route, agency };
      })
    );

    return res.status(200).json({ 
      success: true, 
      count: populated.length,
      data: populated 
    });

  } catch (error: any) {
    console.error("GetReservationsForClient:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Erreur serveur",
      error: error.message 
    });
  }
};