import { Request, Response } from "express";
import { TicketCollection } from "../models/TicketModel";
import nodemailer from "nodemailer";
import path from "path";

export const SendTicketByEmail = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { email } = req.body;
        // Récupère le ticket
        const ticket = await TicketCollection.findById(id);
        if (!ticket) {
            return res.json({ message: "Billet non trouvé" });
        }
        // Chemin du PDF
        const fileName = `ticket_${ticket.ticketCode}.pdf`;
        const filePath = path.join(__dirname, "../../pdfs", fileName);
        // Configuration du transporteur
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_APP_PASS
            }
        });
        // Options de l'email
        const mailOptions = {
            from: process.env.GMAIL_USER,
            to: email,
            subject: "Votre billet de réservation",
            text: "Veuillez trouver votre billet de réservation en pièce jointe.",
            attachments: [
                {
                    filename: fileName,
                    path: filePath
                }
            ]
        };
        // Envoi de l'email
        await transporter.sendMail(mailOptions);
        return res.json({ message: "Billet envoyé par email avec succès." });
    } catch (error) {
        console.log(error);
        return res.json({ message: "Erreur lors de l'envoi du billet par email." });
    }
}
