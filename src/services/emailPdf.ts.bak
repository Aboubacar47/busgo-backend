import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASS,
  },
});

export const sendTicketByEmail = async (
  email: string,
  pdfBuffer: Buffer,
  reservation: any,
  route: any
) => {
  // Utiliser clientInfo pour personnaliser l'email
  const clientName = reservation.clientInfo?.fullName || "Voyageur";
  const clientPhone = reservation.clientInfo?.phone || "N/A";
  const clientWhatsapp = reservation.clientInfo?.whatsapp || "N/A";

  const mailOptions = {
    from: `"Plateforme de Réservation" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: `🎫 Votre billet de voyage - ${route?.departure} → ${route?.arrival}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #198754 0%, #20c997 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .header h1 { margin: 0; font-size: 28px; }
          .content { background: #f8f9fa; padding: 30px; }
          .ticket-info { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
          .ticket-info h2 { color: #198754; margin-top: 0; border-bottom: 2px solid #198754; padding-bottom: 10px; }
          .info-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #e9ecef; }
          .info-row:last-child { border-bottom: none; }
          .label { color: #6c757d; font-weight: 600; }
          .value { color: #212529; font-weight: 500; }
          .highlight { background: #198754; color: white; padding: 15px; border-radius: 8px; text-align: center; margin: 20px 0; }
          .highlight strong { font-size: 24px; }
          .instructions { background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0; border-radius: 4px; }
          .instructions h3 { color: #856404; margin-top: 0; }
          .instructions ul { margin: 10px 0; padding-left: 20px; }
          .instructions li { margin: 8px 0; color: #856404; }
          .footer { text-align: center; padding: 20px; color: #6c757d; font-size: 12px; }
          .button { display: inline-block; background: #198754; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 10px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <!-- Header -->
          <div class="header">
            <h1>🎫 Billet de Voyage Confirmé</h1>
            <p>Votre réservation est confirmée et payée</p>
          </div>

          <!-- Content -->
          <div class="content">
            <!-- Greeting -->
            <p style="font-size: 16px;">Bonjour <strong>${clientName}</strong>,</p>
            <p>Nous sommes ravis de confirmer votre réservation ! Votre billet pour le trajet <strong>${route?.departure} → ${route?.arrival}</strong> est prêt.</p>

            <!-- Passenger Info -->
            <div class="ticket-info">
              <h2>👤 Informations du Passager</h2>
              <div class="info-row">
                <span class="label">Nom complet :</span>
                <span class="value">${clientName}</span>
              </div>
              <div class="info-row">
                <span class="label">Email :</span>
                <span class="value">${email}</span>
              </div>
              <div class="info-row">
                <span class="label">Téléphone :</span>
                <span class="value">${clientPhone}</span>
              </div>
              <div class="info-row">
                <span class="label">WhatsApp :</span>
                <span class="value">${clientWhatsapp}</span>
              </div>
            </div>

            <!-- Trip Info -->
            <div class="ticket-info">
              <h2>🚌 Détails du Voyage</h2>
              <div class="info-row">
                <span class="label">📍 Départ :</span>
                <span class="value">${route?.departure || "N/A"}</span>
              </div>
              <div class="info-row">
                <span class="label">🏁 Arrivée :</span>
                <span class="value">${route?.arrival || "N/A"}</span>
              </div>
              <div class="info-row">
                <span class="label">📅 Date :</span>
                <span class="value">${route?.date ? new Date(route.date).toLocaleDateString("fr-FR", { 
                  weekday: "long", 
                  day: "numeric", 
                  month: "long", 
                  year: "numeric" 
                }) : "N/A"}</span>
              </div>
              <div class="info-row">
                <span class="label">🕐 Heure :</span>
                <span class="value">${route?.time || "N/A"}</span>
              </div>
              <div class="info-row">
                <span class="label">💺 Nombre de places :</span>
                <span class="value">${reservation.seats}</span>
              </div>
            </div>

            <!-- Payment Info -->
            <div class="highlight">
              <p style="margin: 0;">Code Billet</p>
              <strong>${reservation.ticketCode}</strong>
            </div>

            <div class="ticket-info">
              <h2>💰 Récapitulatif du Paiement</h2>
              <div class="info-row">
                <span class="label">Prix unitaire :</span>
                <span class="value">${route?.price?.toLocaleString() || 0} FCFA</span>
              </div>
              <div class="info-row">
                <span class="label">Nombre de places :</span>
                <span class="value">× ${reservation.seats}</span>
              </div>
              <div class="info-row">
                <span class="label">Frais de service :</span>
                <span class="value" style="color: #198754;">Gratuit</span>
              </div>
              <div class="info-row" style="background: #e7f5ee; margin-top: 10px; padding: 15px; border-radius: 5px;">
                <span class="label" style="font-size: 18px; color: #198754;">TOTAL PAYÉ :</span>
                <span class="value" style="font-size: 20px; color: #198754; font-weight: bold;">${reservation.totalAmount.toLocaleString()} FCFA</span>
              </div>
            </div>

            <!-- Instructions -->
            <div class="instructions">
              <h3>⚠️ Instructions Importantes</h3>
              <ul>
                <li>Présentez ce billet (imprimé ou sur mobile) à l'embarquement</li>
                <li>Arrivez au moins <strong>30 minutes avant</strong> l'heure de départ</li>
                <li>Conservez ce billet jusqu'à la fin du voyage</li>
                <li>Une pièce d'identité peut être demandée à l'embarquement</li>
                <li>En cas de retard, contactez immédiatement l'agence</li>
              </ul>
            </div>

            <!-- PDF Attachment Notice -->
            <div style="background: #d1ecf1; border-left: 4px solid #0dcaf0; padding: 15px; border-radius: 4px; margin: 20px 0;">
              <strong style="color: #0c5460;">📎 Pièce jointe</strong>
              <p style="margin: 5px 0; color: #0c5460;">Votre billet au format PDF est joint à cet email. Vous pouvez l'imprimer ou le présenter sur votre téléphone.</p>
            </div>

            <p style="text-align: center; margin-top: 30px;">
              <strong>Bon voyage ! 🚌✨</strong>
            </p>
          </div>

          <!-- Footer -->
          <div class="footer">
            <p>Cet email a été envoyé automatiquement. Merci de ne pas y répondre.</p>
            <p>Si vous avez des questions, contactez notre service client.</p>
            <hr style="border: none; border-top: 1px solid #dee2e6; margin: 20px 0;">
            <p style="font-size: 11px; color: #adb5bd;">
              © ${new Date().getFullYear()} Plateforme de Réservation de Bus. Tous droits réservés.
            </p>
          </div>
        </div>
      </body>
      </html>
    `,
    attachments: [
      {
        filename: `billet-${reservation.ticketCode}.pdf`,
        content: pdfBuffer,
        contentType: "application/pdf",
      },
    ],
  };

  await transporter.sendMail(mailOptions);
  console.log("✅ Billet envoyé par email à:", email);
};