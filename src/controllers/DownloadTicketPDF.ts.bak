import { Request, Response } from "express";
import { RouteCollection } from "../models/RoutesModel";
import { UsersCollection } from "../models/usermodel";
import { generateTicketPDF } from "../services/pdfService";
import { ReservationModel } from "../models/ReservationModel";

export const DownloadTicketPDF = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const reservation = await ReservationModel.findById(id);
    if (!reservation) {
      return res.status(404).json({ 
        success: false, 
        message: "Réservation introuvable" 
      });
    }

    // Vérifier que le paiement est effectué
    if (reservation.paymentStatus !== "paid") {
      return res.status(400).json({ 
        success: false, 
        message: "Le billet ne peut être téléchargé qu'après paiement" 
      });
    }

    const route = await RouteCollection.findById(reservation.routeId);
    const client = await UsersCollection.findOne({ uid: reservation.clientId });

    const pdfBuffer = await generateTicketPDF(reservation, route, client);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=billet-${reservation.ticketCode}.pdf`
    );
    
    res.send(pdfBuffer);

  } catch (error: any) {
    console.error(" DownloadTicketPDF:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Erreur lors de la génération du PDF",
      error: error.message 
    });
  }
};