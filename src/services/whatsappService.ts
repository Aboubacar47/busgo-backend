import axios from "axios";

// Configuration Twilio WhatsApp API
const TWILIO_ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const TWILIO_WHATSAPP_NUMBER = process.env.TWILIO_WHATSAPP_NUMBER;

export const sendTicketByWhatsApp = async (
  phone: string,
  pdfBuffer: Buffer,
  reservation: any,
  route: any
) => {
  try {
    // Utiliser clientInfo pour personnaliser le message
    const clientName = reservation.clientInfo?.fullName || "Voyageur";
    const clientPhone = reservation.clientInfo?.phone || "N/A";
    
    // Formater le numéro de téléphone (ajouter +225 si nécessaire)
    let formattedPhone = phone.trim();
    if (!formattedPhone.startsWith("+")) {
      if (formattedPhone.startsWith("0")) {
        formattedPhone = "+225" + formattedPhone.substring(1);
      } else {
        formattedPhone = "+225" + formattedPhone;
      }
    }

    // Message WhatsApp enrichi avec clientInfo
    const message = `
🎫 *BILLET DE VOYAGE CONFIRMÉ*

👤 *Passager*
Nom : ${clientName}
Téléphone : ${clientPhone}

🚌 *Détails du Voyage*
📍 Départ : ${route?.departure || "N/A"}
🏁 Arrivée : ${route?.arrival || "N/A"}
📅 Date : ${route?.date ? new Date(route.date).toLocaleDateString("fr-FR", { 
      weekday: "long", 
      day: "numeric", 
      month: "long", 
      year: "numeric" 
    }) : "N/A"}
🕐 Heure : ${route?.time || "N/A"}
💺 Places : ${reservation.seats}

💰 *Paiement*
Montant payé : ${reservation.totalAmount.toLocaleString()} FCFA
Statut : ✅ PAYÉ

🎫 *Code Billet*
${reservation.ticketCode}

⚠️ *Instructions Importantes*
• Présentez ce message à l'embarquement
• Arrivez 30 minutes avant le départ
• Une pièce d'identité peut être demandée
• Conservez ce message jusqu'à la fin du voyage

📧 Un email avec le billet PDF a également été envoyé à : ${reservation.clientInfo?.email || "N/A"}

✨ Bon voyage ! 🚌
`.trim();

    // Option 1 : Envoyer via Twilio (nécessite un compte Twilio configuré)
    if (TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN && TWILIO_WHATSAPP_NUMBER) {
      try {
        const twilioResponse = await axios.post(
          `https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}/Messages.json`,
          new URLSearchParams({
            From: `whatsapp:${TWILIO_WHATSAPP_NUMBER}`,
            To: `whatsapp:${formattedPhone}`,
            Body: message,
          }),
          {
            auth: {
              username: TWILIO_ACCOUNT_SID,
              password: TWILIO_AUTH_TOKEN,
            },
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
          }
        );

        console.log("✅ Billet envoyé par WhatsApp (Twilio) à:", formattedPhone);
        return twilioResponse.data;
      } catch (twilioError: any) {
        console.error("❌ Erreur Twilio:", twilioError.response?.data || twilioError.message);
        throw twilioError;
      }
    }

    // Option 2 : Envoyer via WhatsApp Business API (Meta Cloud API)
    // Décommenter et configurer si vous utilisez Meta Cloud API
    /*
    const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;
    const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;

    if (WHATSAPP_TOKEN && WHATSAPP_PHONE_NUMBER_ID) {
      const metaResponse = await axios.post(
        `https://graph.facebook.com/v18.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`,
        {
          messaging_product: "whatsapp",
          to: formattedPhone.replace("+", ""),
          type: "text",
          text: { body: message },
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${WHATSAPP_TOKEN}`,
          },
        }
      );

      console.log("✅ Billet envoyé par WhatsApp (Meta) à:", formattedPhone);
      return metaResponse.data;
    }
    */

    // Option 3 : Utiliser une API tierce (ex: WATI, GreenAPI, etc.)
    // À implémenter selon votre fournisseur

    // Si aucune configuration n'est disponible
    console.warn("⚠️ Aucune configuration WhatsApp active. Message préparé mais non envoyé.");
    console.log("Message qui aurait été envoyé:", message);
    console.log("Destinataire:", formattedPhone);

    // Retourner un succès simulé en développement
    return {
      success: true,
      message: "WhatsApp simulé (aucune API configurée)",
      recipient: formattedPhone,
      content: message,
    };

  } catch (error: any) {
    console.error("❌ Erreur envoi WhatsApp:", error.response?.data || error.message);
    throw new Error(`Échec envoi WhatsApp: ${error.message}`);
  }
};

/**
 * Fonction utilitaire pour valider et formater les numéros de téléphone
 */
export const formatPhoneForWhatsApp = (phone: string): string => {
  let cleaned = phone.replace(/[^\d+]/g, "");
  
  if (!cleaned.startsWith("+")) {
    if (cleaned.startsWith("0")) {
      cleaned = "+225" + cleaned.substring(1);
    } else if (cleaned.startsWith("225")) {
      cleaned = "+" + cleaned;
    } else {
      cleaned = "+225" + cleaned;
    }
  }
  
  return cleaned;
};