import { Request, Response } from "express";
import { RouteCollection } from "../models/RoutesModel";
import { UsersCollection } from "../models/usermodel";
import { ReservationModel } from "../models/ReservationModel";

export const GetReservationsForAgency = async (req: Request, res: Response) => {
  try {
    const { agencyId } = req.params;

    if (!agencyId) {
      return res.status(400).json({ 
        success: false, 
        message: "agencyId manquant" 
      });
    }

    const reservations = await ReservationModel.find({ agencyId })
      .sort({ createdAt: -1 })
      .lean();

    // Populate les infos
    const populated = await Promise.all(
      reservations.map(async (r: any) => {
        const route = await RouteCollection.findById(r.routeId)
          .select("departure arrival date time price")
          .lean();
        
        const client = await UsersCollection.findOne({ uid: r.clientId })
          .select("name email tel")
          .lean();

        return { ...r, route, client };
      })
    );

    return res.status(200).json({ 
      success: true, 
      count: populated.length,
      data: populated 
    });

  } catch (error: any) {
    console.error("GetReservationsForAgency:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Erreur serveur",
      error: error.message 
    });
  }
};