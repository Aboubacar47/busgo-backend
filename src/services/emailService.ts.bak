import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// Configuration du transporteur Gmail
export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASS,
  },
});


// Fonction pour envoyer l'email de vérification à l'admin
export const sendAdminVerificationEmail = async (agency: any) => {
  try {
    const baseUrl = process.env.FRONTEND_URL || "http://localhost:5173";
    const verificationLink = `${baseUrl}/admin/verify-agency/${agency.verificationToken}`;

    const mailOptions = {
      from: `"BusGO" <${process.env.GMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: "Nouvelle agence en attente de validation",
      html: `
        <h2>Nouvelle agence à valider</h2>
        <p>L'agence <strong>${agency.name}</strong> souhaite créer un compte.</p>
        <p>Email: ${agency.email}</p>
        <p>Téléphone: ${agency.phone}</p>
        <p>Adresse: ${agency.address}</p>
        <p>Cliquez sur le bouton ci-dessous pour valider cette agence :</p>
        <a href="${verificationLink}" style="
          display: inline-block;
          padding: 10px 20px;
          color: white;
          background-color: green;
          text-decoration: none;
          border-radius: 5px;
          font-weight: bold;
        ">Valider l'agence</a>
        <p>Si vous n'êtes pas l'admin, ignorez ce message.</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("Email de validation envoyé à l'admin");
  } catch (error) {
    console.error("Erreur lors de l'envoi de l'email:", error);
  }
};
