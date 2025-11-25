import { Request, Response } from "express";
import { AgencieCollection } from "../models/AgenciesModel";

export const AgencyReject = async (req: Request, res: Response) => {
    try {
        
        const { token } = req.params;

         const agency = await AgencieCollection.findOne({ verificationToken: token });

         if (!agency) return res.status(404).json({message: "Agence non trouvée"});

         agency.status = "rejected";
         await agency.save();

         res.json({ success: true, message: "Agence rejetée" });
        
    } catch (error) {
        console.log(error)
    }
}