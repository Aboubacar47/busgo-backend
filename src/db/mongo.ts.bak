import { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";


export const DBConnect = async (req: Request, res: Response, next: NextFunction) => {
    try {

        if (mongoose.connection.readyState === 1) {
            return next()
        }

        await mongoose.connect(process.env.db_url!, {
            dbName: "BusGoDB"
        })

        return next()

    } catch (error) {
        console.log(error)
        return res.json({ message: "Connexion impossible à la db" })
    }
}