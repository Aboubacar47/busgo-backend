import { Request, Response } from "express";
import { AgencieCollection } from "../models/AgenciesModel";

export const AgencyValidate = async (req: Request, res: Response) => {
    try {

        const { token } = req.params;

        const agency = await AgencieCollection.findOne({ verificationToken: token });

        if (!agency) return res.status(404).json({message: "Agence non trouvée"});

        agency.status = "approved";
        await agency.save();

        res.json({message: "Agence validée ! Elle peut maintenant se connecter."})
        
    } catch (error) {
        console.log(error)
    }
}