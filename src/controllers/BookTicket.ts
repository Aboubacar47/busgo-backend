import { Request, Response } from "express";
import { TicketCollection } from "../models/TicketModel";

export const BookTicket = async (req: Request, res: Response) => {
    try {
        const { userId, agencyId, routeId, seatNumber, ticketCode } = req.body;
        // Création d'un nouveau ticket
        const newTicket = new TicketCollection({
            userId,
            agencyId,
            routeId,
            seatNumber,
            ticketCode,
            paymentStatus: "pending"
        });
        await newTicket.save();
        return res.json({ message: "Billet réservé avec succès.", ticket: newTicket });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Erreur lors de la réservation du billet." });
    }
}
