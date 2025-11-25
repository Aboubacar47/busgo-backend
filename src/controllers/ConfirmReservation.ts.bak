import { Request, Response } from "express";
import { ReservationModel } from "../models/ReservationModel";
import { oneSignalService } from "../services/oneSignalService";

export const ConfirmReservation = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const reservation = await ReservationModel.findById(id)
      .populate("routeId")
      .populate("clientId");

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Réservation introuvable",
      });
    }

    if (reservation.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: "Cette réservation ne peut pas être confirmée",
      });
    }

    reservation.status = "confirmed";
    await reservation.save();

    // Notification au client
    try {
      const route: any = reservation.routeId;
      const routeInfo = `${route.departure} → ${route.arrival}`;
      
      await oneSignalService.notifyReservationConfirmed(
        reservation.clientId,
        routeInfo,
        reservation.clientInfo.fullName
      );
    } catch (error) {
      console.error("Erreur notification client:", error);
    }

    res.status(200).json({
      success: true,
      message: "Réservation confirmée avec succès",
      data: reservation,
    });
  } catch (error: any) {
    console.error("Erreur confirmation réservation:", error);
    res.status(500).json({
      success: false,
      message: "Erreur lors de la confirmation",
    });
  }
};