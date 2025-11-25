import { Request, Response } from "express";
import { TicketCollection } from "../models/TicketModel";

export const MyTickets = async (req: Request, res: Response) => {
    try {
        const { userId } = req.params;
        // Récupère tous les tickets de l'utilisateur
        const tickets = await TicketCollection.find({ userId }).populate('agencyId routeId');
        if (!tickets || tickets.length === 0) {
            return res.json({ message: "Aucun ticket trouvé pour cet utilisateur." });
        }
        return res.json(tickets);
    } catch (error) {
        console.log(error);
        return res.json({ message: "Erreur lors de la récupération des tickets." });
    }
}
