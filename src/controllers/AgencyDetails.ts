import { Request, Response } from 'express';
import { AgencieCollection } from '../models/AgenciesModel';

export const AgencyDetails = async (req: Request, res: Response): Promise<void> => {
  try {
    const { firebaseUid } = req.params;

    if (!firebaseUid) {
      res.status(400).json({ 
        success: false,
        message: "Firebase UID requis" 
      });
      return;
    }

    const agency = await AgencieCollection.findOne({ firebaseUid });

    if (!agency) {
      res.status(404).json({
        success: false,
        message: "Agence non trouvée"
      });
      return;
    }

    // Ajouter le status pour que le frontend sache si l'agence est approved/pending/rejected
    res.status(200).json({
      success: true,
      data: {
        _id: agency._id,
        name: agency.name,
        email: agency.email,
        role: agency.role,
        firebaseUid: agency.firebaseUid,
        status: agency.status  // ← Ajout du champ status
      }
    });

  } catch (error: any) {
    console.error('Erreur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur'
    });
  }
};
