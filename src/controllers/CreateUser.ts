import { Request, Response } from "express";
import { UsersCollection } from "../models/usermodel";
import bcrypt from "bcrypt";

export const CreateUser = async (req: Request, res: Response) => {
  try {
    const { name, tel, role, email, uid, password, photoURL } = req.body;

    // Vérification des champs obligatoires minimum
    if (!name || !role || !email || !uid) {
      return res.json({ message: "Certains champs obligatoires sont manquants (name, role, email, uid)." });
    }

    // Vérifier si l'utilisateur existe déjà via uid ou email
    const existingUser = await UsersCollection.findOne({ $or: [{ uid }, { email }] });
    if (existingUser) {
      return res.json({ message: "Utilisateur existe déjà", data: existingUser });
    }

    // Hasher le mot de passe si fourni (pour formulaire classique)
    let hashedPassword = undefined;
    if (password) {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    // Créer le nouvel utilisateur
    const newUser = new UsersCollection({
      uid,
      name,
      role,
      email,
      tel: tel || null, // facultatif
      password: hashedPassword || null,
      photoURL: photoURL || null,
      createdAt: new Date().toISOString(),
    });

    await newUser.save();

    return res.json({ message: "ok", data: newUser });
  } catch (error) {
    console.error(error);
    return res.json({ message: "Une erreur s'est produite." });
  }
};
