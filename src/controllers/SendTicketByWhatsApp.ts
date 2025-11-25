import { Request, Response } from "express";
import { TicketCollection } from "../models/TicketModel";

export const SendTicketByWhatsApp = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { phoneNumber } = req.body;
        // Récupère le ticket
        const ticket = await TicketCollection.findById(id);
        if (!ticket) {
            return res.json({ message: "Billet non trouvé" });
        }
        
        // Logique pour envoyer le billet par WhatsApp (à implémenter)
        

        return res.json({ message: "Billet envoyé par WhatsApp avec succès." });
    } catch (error) {
        console.log(error);
        return res.json({ message: "Erreur lors de l'envoi du billet par WhatsApp." });
    }
}