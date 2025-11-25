import { Request, Response } from "express";
import { ReservationModel } from "../models/ReservationModel";

export const UpdateClientInfo = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { clientInfo } = req.body;

    const reservation = await ReservationModel.findById(id);

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Réservation introuvable",
      });
    }

    // Validation
    if (!clientInfo.fullName || !clientInfo.email || !clientInfo.phone || !clientInfo.whatsapp) {
      return res.status(400).json({
        success: false,
        message: "Informations client incomplètes",
      });
    }

    reservation.clientInfo = {
      fullName: clientInfo.fullName.trim(),
      email: clientInfo.email.trim().toLowerCase(),
      phone: clientInfo.phone.trim(),
      whatsapp: clientInfo.whatsapp.trim(),
      emergencyContact: clientInfo.emergencyContact?.trim(),
      idNumber: clientInfo.idNumber?.trim(),
    };

    await reservation.save();

    res.status(200).json({
      success: true,
      message: "Informations client mises à jour",
      data: reservation,
    });
  } catch (error: any) {
    console.error("Erreur mise à jour clientInfo:", error);
    res.status(500).json({
      success: false,
      message: "Erreur lors de la mise à jour",
    });
  }
};