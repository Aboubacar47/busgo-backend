import { Request, Response } from "express";
import { ReservationModel } from "../models/ReservationModel";
import { RouteCollection } from "../models/RoutesModel";
import { oneSignalService } from "../services/oneSignalService";

export const CancelReservation = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const reservation = await ReservationModel.findById(id)
      .populate("routeId");

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Réservation introuvable",
      });
    }

    if (reservation.status === "cancelled") {
      return res.status(400).json({
        success: false,
        message: "Cette réservation est déjà annulée",
      });
    }

    // Si la réservation était confirmée, remettre les places
    if (reservation.status === "confirmed") {
      const route = await RouteCollection.findById(reservation.routeId);
      if (route) {
        route.seats += reservation.seats;
        await route.save();
      }
    }

    reservation.status = "cancelled";
    await reservation.save();

    // Notification au client
    try {
      const route: any = reservation.routeId;
      const routeInfo = `${route.departure} → ${route.arrival}`;
      
      await oneSignalService.notifyReservationCancelled(
        reservation.clientId,
        routeInfo,
        reservation.clientInfo.fullName,
        reason
      );
    } catch (error) {
      console.error("Erreur notification client:", error);
    }

    res.status(200).json({
      success: true,
      message: "Réservation annulée avec succès",
      data: reservation,
    });
  } catch (error: any) {
    console.error("Erreur annulation réservation:", error);
    res.status(500).json({
      success: false,
      message: "Erreur lors de l'annulation",
    });
  }
};