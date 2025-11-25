import axios from "axios";
import { NotificationData } from "../types";

const ONESIGNAL_APP_ID = process.env.ONESIGNAL_APP_ID!;
const ONESIGNAL_API_KEY = process.env.ONESIGNAL_API_KEY!;
const ONESIGNAL_API_URL = "https://onesignal.com/api/v1/notifications";

export const oneSignalService = {
  /** Envoi générique de notification */
  async sendNotification(payload: NotificationData) {
    try {
      const response = await axios.post(
        ONESIGNAL_API_URL,
        {
          app_id: ONESIGNAL_APP_ID,
          include_external_user_ids: payload.userIds,
          headings: { en: payload.title },
          contents: { en: payload.message },
          data: payload.data || {},
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Basic ${ONESIGNAL_API_KEY}`,
          },
        }
      );

      console.log("✅ Notification OneSignal envoyée:", payload.title);
      return { success: true, data: response.data };
    } catch (error: any) {
      console.error("❌ Erreur OneSignal:", error.response?.data || error.message);
      return { success: false, error: error.message };
    }
  },

  /** Notification nouvelle réservation (pour l'agence) */
  async notifyNewReservation(
    agencyFirebaseUid: string, 
    clientName: string, 
    routeInfo: string,
    clientPhone: string,
    seats: number
  ) {
    return this.sendNotification({
      userIds: [agencyFirebaseUid],
      title: "🆕 Nouvelle Réservation",
      message: `${clientName} a réservé ${seats} place(s) pour ${routeInfo}. Contact: ${clientPhone}`,
      data: { 
        type: "NEW_RESERVATION", 
        clientName,
        clientPhone,
        routeInfo,
        seats,
        timestamp: new Date().toISOString() 
      },
    });
  },

  /** Notification confirmation réservation (client) */
  async notifyReservationConfirmed(
    clientFirebaseUid: string, 
    routeInfo: string,
    clientName?: string
  ) {
    const greeting = clientName ? `Bonjour ${clientName}` : "Bonjour";
    return this.sendNotification({
      userIds: [clientFirebaseUid],
      title: "✅ Réservation Confirmée",
      message: `${greeting}, votre réservation pour ${routeInfo} a été confirmée !`,
      data: { 
        type: "RESERVATION_CONFIRMED",
        routeInfo,
        timestamp: new Date().toISOString() 
      },
    });
  },

  /** Notification mise en attente (client) */
  async notifyReservationPending(
    clientFirebaseUid: string, 
    routeInfo: string,
    clientName?: string
  ) {
    const greeting = clientName ? `Bonjour ${clientName}` : "Bonjour";
    return this.sendNotification({
      userIds: [clientFirebaseUid],
      title: "⏳ Réservation En Attente",
      message: `${greeting}, votre réservation pour ${routeInfo} est en cours de traitement`,
      data: { 
        type: "RESERVATION_PENDING",
        routeInfo,
        timestamp: new Date().toISOString() 
      },
    });
  },

  /** Notification annulation (client) */
  async notifyReservationCancelled(
    clientFirebaseUid: string, 
    routeInfo: string, 
    clientName?: string,
    reason?: string
  ) {
    const greeting = clientName ? `Bonjour ${clientName}` : "Bonjour";
    const reasonText = reason ? `: ${reason}` : "";
    
    return this.sendNotification({
      userIds: [clientFirebaseUid],
      title: "❌ Réservation Annulée",
      message: `${greeting}, votre réservation pour ${routeInfo} a été annulée${reasonText}`,
      data: { 
        type: "RESERVATION_CANCELLED",
        routeInfo,
        reason,
        timestamp: new Date().toISOString() 
      },
    });
  },

  /** Notification envoi ticket (email ou WhatsApp) */
  async notifyTicketSent(
    firebaseUid: string, 
    routeInfo: string, 
    medium: "email" | "whatsapp",
    clientName?: string
  ) {
    const greeting = clientName ? `Bonjour ${clientName}` : "Bonjour";
    const message =
      medium === "email"
        ? `${greeting}, votre ticket pour ${routeInfo} a été envoyé par email 📧`
        : `${greeting}, votre ticket pour ${routeInfo} a été envoyé par WhatsApp 💬`;

    return this.sendNotification({
      userIds: [firebaseUid],
      title: "🎫 Ticket Envoyé",
      message,
      data: { 
        type: "TICKET_SENT", 
        medium, 
        routeInfo,
        timestamp: new Date().toISOString() 
      },
    });
  },

  /** Notification paiement réussi */
  async notifyPaymentSuccess(
    firebaseUid: string, 
    amount: number, 
    routeInfo: string,
    clientName?: string
  ) {
    const greeting = clientName ? `Félicitations ${clientName}` : "Félicitations";
    
    return this.sendNotification({
      userIds: [firebaseUid],
      title: "💳 Paiement Réussi",
      message: `${greeting}, votre paiement de ${amount.toLocaleString()} FCFA pour ${routeInfo} a été confirmé.`,
      data: { 
        type: "PAYMENT_SUCCESS", 
        amount, 
        routeInfo,
        timestamp: new Date().toISOString() 
      },
    });
  },

  /** Notification rappel voyage (J-1 ou quelques heures avant) */
  async notifyTripReminder(
    firebaseUid: string,
    routeInfo: string,
    departureTime: string,
    clientName?: string
  ) {
    const greeting = clientName ? `Bonjour ${clientName}` : "Bonjour";
    
    return this.sendNotification({
      userIds: [firebaseUid],
      title: "⏰ Rappel de Voyage",
      message: `${greeting}, votre voyage ${routeInfo} est prévu demain à ${departureTime}. N'oubliez pas votre billet !`,
      data: { 
        type: "TRIP_REMINDER", 
        routeInfo,
        departureTime,
        timestamp: new Date().toISOString() 
      },
    });
  },

  /** Notification promotion/offre spéciale */
  async notifyPromotion(
    userIds: string[],
    title: string,
    message: string,
    promoCode?: string
  ) {
    return this.sendNotification({
      userIds,
      title: `🎁 ${title}`,
      message,
      data: { 
        type: "PROMOTION", 
        promoCode,
        timestamp: new Date().toISOString() 
      },
    });
  },
};