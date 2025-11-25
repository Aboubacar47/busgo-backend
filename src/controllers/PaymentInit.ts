import { Request, Response } from "express";
import { RouteCollection } from "../models/RoutesModel";
import { UsersCollection } from "../models/usermodel";
import { oneSignalService } from "../services/oneSignalService";
import { generateTicketPDF } from "../services/pdfService";
import { sendTicketByWhatsApp } from "../services/whatsappService";
import { sendTicketByEmail } from "../services/emailPdf";
import { ReservationModel } from "../models/ReservationModel";

export const InitPayment = async (req: Request, res: Response) => {
  try {
    const { reservationId, amount, paymentMethod } = req.body;

    if (!reservationId || !amount) {
      return res.status(400).json({ 
        success: false, 
        message: "ReservationId ou montant manquant" 
      });
    }

    // Récupérer la réservation avec les infos client
    const reservation = await ReservationModel.findById(reservationId);
    if (!reservation) {
      return res.status(404).json({ 
        success: false, 
        message: "Réservation introuvable" 
      });
    }

    // Vérifier que clientInfo existe
    if (!reservation.clientInfo || !reservation.clientInfo.email || !reservation.clientInfo.whatsapp) {
      return res.status(400).json({ 
        success: false, 
        message: "Informations client manquantes" 
      });
    }

    // Vérifier le montant
    if (amount !== reservation.totalAmount) {
      return res.status(400).json({ 
        success: false, 
        message: `Montant incorrect. Attendu: ${reservation.totalAmount} FCFA` 
      });
    }

    // Vérifier que la réservation est confirmée
    if (reservation.status !== "confirmed") {
      return res.status(400).json({ 
        success: false, 
        message: "La réservation doit être confirmée avant le paiement" 
      });
    }

    // ICI : Intégrer votre gateway de paiement réel
    // Exemples : Stripe, PayPal, Wave, Orange Money, MTN Mobile Money, etc.
    // const paymentResult = await stripeService.charge(amount, reservation.clientInfo.email);
    
    // ✅ SIMULATION : Pour le développement, on simule un paiement réussi
    const paymentSuccess = true;

    if (!paymentSuccess) {
      reservation.paymentStatus = "failed";
      await reservation.save();
      
      return res.status(400).json({ 
        success: false, 
        message: "Paiement échoué" 
      });
    }

    // ✅ Paiement réussi
    reservation.paymentStatus = "paid";
    await reservation.save();

    console.log("✅ Paiement confirmé pour la réservation:", reservationId);

    // Récupérer les infos complètes
    const route = await RouteCollection.findById(reservation.routeId);
    const client = await UsersCollection.findOne({ uid: reservation.clientId });

    // Générer le PDF avec les clientInfo
    const pdfBuffer = await generateTicketPDF(reservation, route, client);
    
    // Sauvegarder le PDF (optionnel, ou le stocker sur S3/Firebase Storage)
    reservation.pdfUrl = `tickets/${reservation._id}.pdf`;
    await reservation.save();

    // ✅ ENVOYER PAR EMAIL (utiliser clientInfo.email)
    try {
      await sendTicketByEmail(
        reservation.clientInfo.email, 
        pdfBuffer, 
        reservation, 
        route
      );
      reservation.emailSent = true;
      await reservation.save();
      
      console.log("✅ Billet envoyé par email à:", reservation.clientInfo.email);
      
      // Notification email envoyé
      if (client?.uid) {
        const routeInfo = `${route?.departure} → ${route?.arrival}`;
        await oneSignalService.notifyTicketSent(
          client.uid, 
          routeInfo, 
          "email",
          reservation.clientInfo.fullName
        );
      }
    } catch (error) {
      console.error("❌ Erreur envoi email:", error);
    }

    // ✅ ENVOYER PAR WHATSAPP (utiliser clientInfo.whatsapp)
    try {
      await sendTicketByWhatsApp(
        reservation.clientInfo.whatsapp, 
        pdfBuffer, 
        reservation, 
        route
      );
      reservation.whatsappSent = true;
      await reservation.save();
      
      console.log("✅ Billet envoyé par WhatsApp à:", reservation.clientInfo.whatsapp);
      
      // Notification WhatsApp envoyé
      if (client?.uid) {
        const routeInfo = `${route?.departure} → ${route?.arrival}`;
        await oneSignalService.notifyTicketSent(
          client.uid, 
          routeInfo, 
          "whatsapp",
          reservation.clientInfo.fullName
        );
      }
    } catch (error) {
      console.error("❌ Erreur envoi WhatsApp:", error);
    }

    // Notification de paiement réussi
    if (client?.uid && route) {
      const routeInfo = `${route.departure} → ${route.arrival}`;
      await oneSignalService.notifyPaymentSuccess(
        client.uid, 
        reservation.totalAmount, 
        routeInfo,
        reservation.clientInfo.fullName
      );
    }

    return res.status(200).json({ 
      success: true, 
      message: "Paiement effectué avec succès. Billet envoyé par email et WhatsApp !",
      data: {
        reservation,
        ticketCode: reservation.ticketCode,
        pdfUrl: reservation.pdfUrl,
        sentTo: {
          email: reservation.clientInfo.email,
          whatsapp: reservation.clientInfo.whatsapp
        }
      }
    });

  } catch (error: any) {
    console.error("❌ InitPayment:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Erreur lors du paiement",
      error: error.message 
    });
  }
};