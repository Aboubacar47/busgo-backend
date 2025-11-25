import { Request, Response } from "express";
import { ReservationModel } from "../models/ReservationModel";
import { RouteCollection } from "../models/RoutesModel";
import { AgencieCollection } from "../models/AgenciesModel";

export const GetReservationById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // Récupérer la réservation
    const reservation = await ReservationModel.findById(id).lean();

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Réservation introuvable",
      });
    }

    // FIX: Populate manuellement pour avoir la même structure que GetReservationsForClient
    const route = await RouteCollection.findById(reservation.routeId)
      .select("departure arrival date time price duration")
      .lean();

    const agency = await AgencieCollection.findById(reservation.agencyId)
      .select("name phone ville")
      .lean();

    // Retourner avec la même structure que les autres endpoints
    const populatedReservation = {
      ...reservation,
      route,
      agency,
    };

    res.status(200).json({
      success: true,
      data: populatedReservation,
    });
  } catch (error: any) {
    console.error("Erreur récupération réservation:", error);
    res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération de la réservation",
    });
  }
};