import { Request, Response } from "express";
import { RouteCollection } from "../models/RoutesModel";
import { BookingCollection } from "../models/BookingModel";

export const CreateBooking = async (req: Request, res: Response) => {
  try {
    const { routeId, userId } = req.body;

    const booking = await BookingCollection.create({ route: routeId, user: userId });

    // Incrémenter le compteur de réservations pour la route
    const route = await RouteCollection.findById(routeId);
    if (route) {
      route.bookingsCount += 1;

      // Popularity = bookingsCount (ou un autre calcul plus complexe)
      route.popularity = route.bookingsCount;

      await route.save();
    }

    res.status(201).json({ success: true, data: booking });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Erreur lors de la réservation" });
  }
};
