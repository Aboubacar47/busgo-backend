import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { UsersCollection } from "../models/usermodel";

export const LoginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    //Vérification des champs
    if (!email || !password) {
      return res.status(400).json({ message: "Email et mot de passe requis." });
    }

    //  Recherche utilisateur
    const user = await UsersCollection.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "Utilisateur introuvable." });
    }

    // Vérifier si mot de passe local existe
    if (!user.password) {
      return res.status(400).json({ 
        message: "Cet utilisateur n’a pas de mot de passe défini. Connectez-vous via Firebase." 
      });
    }

    //  Comparer mot de passe
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Mot de passe incorrect." });
    }

    //  Si tout OK, renvoyer les infos
    return res.status(200).json({
      message: "ok",
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        uid: user.uid,
        role: user.role,
        tel: user.tel,
      }
    });

  } catch (error) {
    console.error("LOGIN ERROR:", error);
    return res.status(500).json({ message: "Erreur serveur", error });
  }
};
