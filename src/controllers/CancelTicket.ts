import { Request, Response } from "express";
import { TicketCollection } from "../models/TicketModel";

export const CancelTicket = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        //On identifie le billet à annuler par son id
        const ticket = await TicketCollection.findById(id);
        if (!ticket) {
            return res.json({ message: "Billet non trouvé" });
        }

        //On met à jour le sttut du billet à annuler
        ticket.paymentStatus = "cancelled";
        await ticket.save();

        return res.json({ message: "Réservation annulée avec succès.", ticket });
    } catch (error) {
        console.log(error);
        return res.json({ message: "Erreur lors de l'annulation de la réservation." });
    }
}