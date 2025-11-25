import { Request, Response } from "express";
import { RouteCollection } from "../models/RoutesModel";
import { UsersCollection } from "../models/usermodel";
import { oneSignalService } from "../services/oneSignalService";
import { ReservationModel } from "../models/ReservationModel";

export const UpdateReservationStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["pending", "confirmed", "cancelled"].includes(status)) {
      return res.status(400).json({ 
        success: false, 
        message: "Statut invalide" 
      });
    }

    const reservation = await ReservationModel.findById(id);
    if (!reservation) {
      return res.status(404).json({ 
        success: false, 
        message: "Réservation introuvable" 
      });
    }

    // Mettre à jour le statut
    reservation.status = status;
    await reservation.save();

    console.log(`Statut réservation ${id} mis à jour: ${status}`);

    // ENVOYER LA NOTIFICATION AU CLIENT
    try {
      const route = await RouteCollection.findById(reservation.routeId);
      const client = await UsersCollection.findOne({ uid: reservation.clientId });

      if (client?.uid && route) {
        const routeInfo = `${route.departure} → ${route.arrival}`;

        // Choisir la notification selon le statut
        if (status === "confirmed") {
          await oneSignalService.notifyReservationConfirmed(client.uid, routeInfo);
        } else if (status === "pending") {
          await oneSignalService.notifyReservationPending(client.uid, routeInfo);
        } else if (status === "cancelled") {
          await oneSignalService.notifyReservationCancelled(client.uid, routeInfo);
        }
      }
    } catch (notifError) {
      console.error("Erreur notification (non bloquante):", notifError);
      // On ne bloque pas la requête même si la notification échoue
    }

    return res.status(200).json({ 
      success: true, 
      message: "Statut mis à jour avec succès",
      data: reservation 
    });

  } catch (error: any) {
    console.error("UpdateReservationStatus:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Erreur serveur",
      error: error.message 
    });
  }
};