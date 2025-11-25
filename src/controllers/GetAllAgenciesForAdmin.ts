import { Request, Response } from "express";
import { AgencieCollection } from "../models/AgenciesModel";

export const GetAllAgenciesForAdmin = async (req: Request, res: Response) => {
  try {
    
    const agencies = await AgencieCollection.find().sort({ createdAt: -1 });

    const pending = agencies.filter(a => a.status === "pending");
    const approved = agencies.filter(a => a.status === "approved");
    const rejected = agencies.filter(a => a.status === "rejected");

    res.json({
      success: true,
      data: { pending, approved, rejected }
    });

  } catch (error) {
    res.status(500).json({ success: false, message: "Erreur serveur." });
  }
};
