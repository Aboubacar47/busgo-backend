import { Request, Response } from "express"
import { AgencieCollection } from "../models/AgenciesModel"

export const AgenciesList = async (req: Request, res: Response) => {
    try {
        const {id} = req.params

        //on récupère la liste des agences
        const agencies = await AgencieCollection.find({ _id: id })
        if (!agencies)
        return  res.json({message: "Pas d'agence trouvée"})
    
    } catch (error) {
        console.log(error)
        return res.json({ message: "Une erreur s'est produite lors de la récupération des agences." })  
    }
}