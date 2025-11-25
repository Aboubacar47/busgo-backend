import PDFDocument from "pdfkit";
import QRCode from "qrcode";

export const generateTicketPDF = async (
  reservation: any,
  route: any,
  client: any
): Promise<Buffer> => {
  return new Promise(async (resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: "A4", margin: 50 });
      const buffers: Buffer[] = [];

      doc.on("data", buffers.push.bind(buffers));
      doc.on("end", () => {
        const pdfBuffer = Buffer.concat(buffers);
        resolve(pdfBuffer);
      });

      // En-tête stylisé
      doc
        .fontSize(30)
        .fillColor("#198754")
        .text("🎫 BILLET DE VOYAGE", { align: "center" });

      doc.moveDown();

      // Code billet avec QR Code
      const qrCodeData = await QRCode.toDataURL(
        reservation.ticketCode || reservation._id.toString()
      );
      doc.image(qrCodeData, { fit: [120, 120], align: "center" });
      
      doc.moveDown();
      doc
        .fontSize(14)
        .fillColor("#000")
        .text(`Code Billet: ${reservation.ticketCode}`, { align: "center", underline: true });

      doc.moveDown(2);

      // ===== INFORMATIONS DU PASSAGER (clientInfo) =====
      doc
        .fontSize(16)
        .fillColor("#198754")
        .text("👤 INFORMATIONS DU PASSAGER", { underline: true });
      doc.moveDown(0.5);

      // Utiliser clientInfo au lieu de client
      const passengerInfo = [
        { label: "Nom complet", value: reservation.clientInfo?.fullName || "N/A" },
        { label: "Email", value: reservation.clientInfo?.email || "N/A" },
        { label: "Téléphone", value: reservation.clientInfo?.phone || "N/A" },
        { label: "WhatsApp", value: reservation.clientInfo?.whatsapp || "N/A" },
      ];

      // Ajouter contact d'urgence si disponible
      if (reservation.clientInfo?.emergencyContact) {
        passengerInfo.push({
          label: "Contact d'urgence",
          value: reservation.clientInfo.emergencyContact,
        });
      }

      // Ajouter pièce d'identité si disponible
      if (reservation.clientInfo?.idNumber) {
        passengerInfo.push({
          label: "Pièce d'identité",
          value: reservation.clientInfo.idNumber,
        });
      }

      passengerInfo.forEach((item) => {
        doc
          .fontSize(11)
          .fillColor("#6b7280")
          .text(item.label + ":", { continued: true })
          .fillColor("#000")
          .text(" " + item.value);
        doc.moveDown(0.3);
      });

      doc.moveDown();

      // ===== INFORMATIONS DU VOYAGE =====
      doc
        .fontSize(16)
        .fillColor("#198754")
        .text("🚌 INFORMATIONS DU VOYAGE", { underline: true });
      doc.moveDown(0.5);

      const tripInfo = [
        { label: "Départ", value: route?.departure || "N/A", icon: "📍" },
        { label: "Arrivée", value: route?.arrival || "N/A", icon: "🏁" },
        { label: "Date", value: route?.date ? new Date(route.date).toLocaleDateString("fr-FR", { 
          weekday: "long", 
          day: "numeric", 
          month: "long", 
          year: "numeric" 
        }) : "N/A", icon: "📅" },
        { label: "Heure de départ", value: route?.time || "N/A", icon: "🕐" },
        { label: "Durée estimée", value: route?.duration || "N/A", icon: "⏱" },
        { label: "Nombre de places", value: reservation.seats.toString(), icon: "💺" },
      ];

      tripInfo.forEach((item) => {
        doc
          .fontSize(11)
          .fillColor("#6b7280")
          .text(`${item.icon} ${item.label}:`, { continued: true })
          .fillColor("#000")
          .text(" " + item.value);
        doc.moveDown(0.3);
      });

      doc.moveDown();

      // ===== INFORMATIONS FINANCIÈRES =====
      doc
        .fontSize(16)
        .fillColor("#198754")
        .text("💰 DÉTAILS DU PAIEMENT", { underline: true });
      doc.moveDown(0.5);

      const financialInfo = [
        { label: "Prix unitaire", value: `${route?.price || 0} FCFA` },
        { label: "Nombre de places", value: `× ${reservation.seats}` },
        { label: "Frais de service", value: "Gratuit" },
      ];

      financialInfo.forEach((item) => {
        doc
          .fontSize(11)
          .fillColor("#6b7280")
          .text(item.label + ":", { continued: true })
          .fillColor("#000")
          .text(" " + item.value);
        doc.moveDown(0.3);
      });

      // Total avec style
      doc.moveDown(0.5);
      doc
        .fontSize(14)
        .fillColor("#198754")
        .text("TOTAL PAYÉ:", { continued: true })
        .fontSize(16)
        .fillColor("#198754")
        .text(` ${reservation.totalAmount.toLocaleString()} FCFA`, { underline: true });

      doc.moveDown(2);

      // ===== STATUTS =====
      doc
        .fontSize(12)
        .fillColor("#059669")
        .text(`✅ Réservation: ${reservation.status.toUpperCase()}`, { align: "center" });
      doc
        .fillColor("#2563eb")
        .text(`💳 Paiement: ${reservation.paymentStatus.toUpperCase()}`, { align: "center" });

      doc.moveDown(2);

      // ===== INSTRUCTIONS =====
      doc
        .fontSize(12)
        .fillColor("#dc2626")
        .text("⚠️ INSTRUCTIONS IMPORTANTES", { underline: true, align: "center" });
      doc.moveDown(0.5);

      const instructions = [
        "Présentez ce billet (imprimé ou sur mobile) à l'embarquement",
        "Arrivez au moins 30 minutes avant l'heure de départ",
        "Conservez ce billet jusqu'à la fin du voyage",
        "Une pièce d'identité peut être demandée à l'embarquement",
        "En cas de retard, contactez immédiatement l'agence",
      ];

      doc.fontSize(10).fillColor("#000");
      instructions.forEach((instruction, index) => {
        doc.text(`${index + 1}. ${instruction}`);
        doc.moveDown(0.2);
      });

      doc.moveDown(2);

      // ===== FOOTER =====
      doc
        .fontSize(8)
        .fillColor("#9ca3af")
        .text(`Document généré le ${new Date().toLocaleString("fr-FR")}`, { align: "center" });
      
      doc.moveDown(0.3);
      doc
        .fontSize(10)
        .fillColor("#198754")
        .text("Merci de voyager avec nous ! Bon voyage ! 🚌✨", { align: "center" });

      // Ligne de séparation
      doc
        .moveTo(50, doc.y + 10)
        .lineTo(545, doc.y + 10)
        .strokeColor("#e5e7eb")
        .stroke();

      doc.moveDown();
      doc
        .fontSize(7)
        .fillColor("#6b7280")
        .text("Ce billet est personnel et non transférable. Toute modification est interdite.", { align: "center" });

      doc.end();
    } catch (error) {
      console.error("❌ Erreur génération PDF:", error);
      reject(error);
    }
  });
};