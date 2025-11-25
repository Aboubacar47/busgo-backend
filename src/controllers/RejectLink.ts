import { Request, Response } from "express";
import { AgencieCollection } from "../models/AgenciesModel";

export const RejectLink = async (req: Request, res: Response) => {
    try {

        const { id } = req.params;

        const agency = await AgencieCollection.findById(id);

        if (!agency) return res.status(404).send("Agence non trouvée");

        agency.status = "rejected";
        await agency.save();

        res.json({message: "Agence rejetée !"});
        
    } catch (error) {
        console.log(error)
    }
}