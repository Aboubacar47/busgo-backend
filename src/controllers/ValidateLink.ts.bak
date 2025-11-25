import { Request, Response } from "express";
import { AgencieCollection } from "../models/AgenciesModel";

export const ValidateLink = async (req: Request, res: Response) => {
  try {
    const { token } = req.params; // maintenant on utilise le token unique

    const agency = await AgencieCollection.findOne({ verificationToken: token });

    if (!agency) return res.status(404).send("Agence non trouvée");

    agency.status = "approved";
    agency.verificationToken = undefined; // le token n'est plus nécessaire après validation
    await agency.save();

    res.json({ message: "Agence validée ! Elle peut maintenant se connecter." });

  } catch (error) {
    console.error(error);
    res.status(500).send("Erreur serveur lors de la validation");
  }
};
