import { Request, Response } from "express";
import { RouteCollection } from "../models/RoutesModel";
import { ReservationModel } from "../models/ReservationModel";

// controllers/reservationController.ts
export const createReservation = async (req: Request, res: Response ) => {
  try {
    const { clientId, agencyId, routeId, seats, clientInfo } = req.body;

    // Validation
    if (!clientId || !agencyId || !routeId || !seats) {
      return res.status(400).json({
        success: false,
        message: "Tous les champs sont requis",
      });
    }

    // Validation des informations client
    if (!clientInfo || !clientInfo.fullName || !clientInfo.email || !clientInfo.phone || !clientInfo.whatsapp) {
      return res.status(400).json({
        success: false,
        message: "Les informations du client sont incomplètes",
      });
    }

    // Récupérer le trajet pour calculer le prix
    const route = await RouteCollection.findById(routeId);
    if (!route) {
      return res.status(404).json({
        success: false,
        message: "Trajet introuvable",
      });
    }

    // Vérifier la disponibilité
    if (route.seats < seats) {
      return res.status(400).json({
        success: false,
        message: `Seulement ${route.seats} place(s) disponible(s)`,
      });
    }

    // Calculer le montant total
    const totalAmount = route.price * seats;

    // Créer la réservation
    const reservation = new ReservationModel({
      clientId,
      agencyId,
      routeId,
      seats,
      totalAmount,
      status: "pending",
      paymentStatus: "pending",
      clientInfo: {
        fullName: clientInfo.fullName.trim(),
        email: clientInfo.email.trim().toLowerCase(),
        phone: clientInfo.phone.trim(),
        whatsapp: clientInfo.whatsapp.trim(),
        emergencyContact: clientInfo.emergencyContact?.trim(),
        idNumber: clientInfo.idNumber?.trim(),
      },
    });

    await reservation.save();

    // Décrémenter les places disponibles
    route.seats -= seats;
    await route.save();

    // ✅ ENVOYER NOTIFICATION À L'AGENCE (OneSignal, Email, etc.)
    // await sendNotificationToAgency(agencyId, reservation);

    res.status(201).json({
      success: true,
      message: "Réservation créée avec succès",
      data: reservation,
    });
  } catch (error: any) {
    console.error("Erreur création réservation:", error);
    res.status(500).json({
      success: false,
      message: "Erreur lors de la création de la réservation",
    });
  }
};