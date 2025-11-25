import { Request, Response } from "express";
import { UsersCollection } from "../models/usermodel"


export const UserConnected = async (req: Request, res: Response) => {
    try {
        const { uid } = req.params

        const { name, tel, role, adresse, } = req.body 

    
        //on récupère l'utilisateur via son uid
        const user = await UsersCollection.findOne({ uid })
   
        
        if (user) {
            return res.json({ message: "ok", data: user })
        }

        //Si l'utilisateur n'a pas été trouvé, on l'ajoute dans la db
        const data = new UsersCollection({
            uid,
            name,
            role,
            adresse,
            tel,

            })
            await data.save()
            return res.json({ message: "ok", data })

    } catch (error) {
        console.log(error)
        return res.json({ message: "Une erreur s'est produite." })
    }
}