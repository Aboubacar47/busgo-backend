import express from "express"
import { AgenciesList } from "../controllers/AgenciesList"
import { AddAgency } from "../controllers/AddAgency"
import { AgencyDetails } from "../controllers/AgencyDetails"
import { RoutesList } from "../controllers/RoutesList"
import { CreateRoute } from "../controllers/CreateRoute"
import { UpdateRoute } from "../controllers/UpdateRoute"
import { BookTicket } from "../controllers/BookTicket"
import { MyTickets } from "../controllers/MyTickets"
import { DownloadTicketPDF } from "../controllers/DownloadTicketPDF"
import { SendTicketByEmail } from "../controllers/SendTicketByEmail"
import { SendTicketByWhatsApp } from "../controllers/SendTicketByWhatsApp"
import { CancelTicket } from "../controllers/CancelTicket"
import { CreateUser } from "../controllers/CreateUser"
import { CreateBus } from "../controllers/CreateBus"
import { GetBusByAgency } from "../controllers/GetBusByAgency"
import { LoginUser } from "../controllers/LoginUser"
import { LoginAdmin } from "../controllers/LoginAdmin"
import { AgencyValidate } from "../controllers/AgencyValidate"
import { AgencyReject } from "../controllers/AgencyReject"
import { ValidateLink } from "../controllers/ValidateLink"
import { RejectLink } from "../controllers/RejectLink"
import { LoginAgence } from "../controllers/LoginAgence"
import { verifyAgency } from "../controllers/VerifyAgency"
import { GetAllAgenciesForAdmin } from "../controllers/GetAllAgenciesForAdmin"
import { UpdateBus } from "../controllers/UpdateBus"
import { DeleteBus } from "../controllers/DeleteBus"
import { DeleteRoute } from "../controllers/DeleteRoute"
import { createReservation } from "../controllers/CreateReservation";
import { UpdateReservationStatus } from "../controllers/UpdateReservationStatus";
import { GetReservationsForClient } from "../controllers/GetReservationByClient"
import { GetReservationsForAgency } from "../controllers/GetReservationByAgency"
import { InitPayment } from "../controllers/PaymentInit";
import { GetUserProfile } from "../controllers/GetUserProfile"
import { UpdateUserProfile } from "../controllers/UpdateUserProfile";
import { ChangePassword } from "../controllers/ChangePassword";
import { UploadAvatar } from "../controllers/UploadAvatar";
import { DeleteAccount } from "../controllers/DeleteAccount";
import { GetAllRoutes } from "../controllers/GetAllRoutes";
import { SearchRoutes } from "../controllers/SearchRoutes";
import { GetRouteDetails } from "../controllers/GetRouteDetails";
import { getAllAgencies } from "../controllers/GetAllAgencies"
import { getAgencyTrajets } from "../controllers/GetAgencyRoute"
import { deleteAvatar } from "../controllers/DeleteAvatar"
import { GetPopularRoutes } from "../controllers/GetPopularRoutes"
import { GetReservationById } from "../controllers/GetReservationByID"
import { ConfirmReservation } from "../controllers/ConfirmReservation"
import { CancelReservation } from "../controllers/CancelReservation"
import { UpdateClientInfo } from "../controllers/UpdateClientInfo"

const routes = express.Router()

//On connecte un Admin
routes.post("/loginAdmin", LoginAdmin);

//On créé un utilisateur
routes.post("/users", CreateUser)

routes.get("/users/profile/:uid", GetUserProfile);

routes.put("/users/profile/:uid", UpdateUserProfile);

routes.put("/users/password/:uid", ChangePassword);

// Upload avatar
routes.put("/users/avatar/:uid", UploadAvatar);

// DELETE avatar
routes.delete("/users/avatar/:uid", deleteAvatar);

routes.delete("/users/account/:uid", DeleteAccount);

//Login user
routes.post("/loginUsers", LoginUser )

//login Agence
routes.post("/loginAgence", LoginAgence);


routes.get("/getAllAgence", getAllAgencies);

routes.get("/agence/:agencyId/trajets", getAgencyTrajets);

//On récupère la liste des agences
routes.get("/agencies-list", AgenciesList)

//On ajoute une agence (Admin uniquement)
routes.post("/agencies", AddAgency)

//On affiche une agence précise 
routes.get("/agencies/firebase/:firebaseUid", AgencyDetails)

//On récupere la liste des agences en attente
routes.get("/admin/agencies/all", GetAllAgenciesForAdmin)

//On valide une agence
routes.patch("/agencies/validate-agency/:token", AgencyValidate)

//On rejete une agence
routes.patch("/agencies/reject/:token", AgencyReject)

//L'admin valide une agence
routes.get("/agencies/:id/validate-link", ValidateLink)

//L'admin reject une agence
routes.get("/agencies/:id/reject-link", RejectLink)

//l'admin verifie l'agence
routes.get("/admin/verify-agency/:token", verifyAgency);

routes.post("/reservations", createReservation);

routes.get("/reservations/:id", GetReservationById);

routes.get("/reservations/client/:clientId", GetReservationsForClient);

// AGENCE - récupérer les réservations liées à une agence
routes.get("/reservations/agency/:agencyId", GetReservationsForAgency);

// AGENCE - mettre à jour le statut d'une réservation
routes.patch("/reservations/:id/status", UpdateReservationStatus);

//  CONFIRMER UNE RÉSERVATION
routes.patch("/reservations/:id/confirm", ConfirmReservation);

routes.patch("/reservations/:id/cancel", CancelReservation);

//  METTRE À JOUR LES INFOS CLIENT
routes.patch("/reservations/:id/client-info", UpdateClientInfo);



//On créé un nouveau bus
routes.post("/bus", CreateBus)

//On recupere les bus d'une agence
routes.get("/bus/:agencyId", GetBusByAgency)

// UPDATE
routes.put("/bus/:id", UpdateBus);

// DELETE
routes.delete("/bus/:id", DeleteBus);



//On créé un itinéraire ou trajet (Agence uniquement)
routes.post("/routes", CreateRoute)

//On modifie le trajet (Agence uniquement)
routes.put("/routes/:id", UpdateRoute)

// Tous les trajets disponibles
routes.get("/routes", GetAllRoutes);

// Recherche avec filtres
routes.get("/routes/search", SearchRoutes);

// Obtenez les routes populaires
routes.get("/routes/popular", GetPopularRoutes);

// Détails d'un trajet
routes.get("/routes/details/:id", GetRouteDetails);

// Supprimer un trajet (Agence uniquement)
routes.delete("/routes/:id", DeleteRoute);

//On affiche la liste des itinéraires disponibles
routes.get("/routes/:agencyId", RoutesList)



routes.post("/payments", InitPayment);

//On télécharge le billet au format PDF
routes.get("/reservations/:id/pdf", DownloadTicketPDF)

//On reserve un billet (Utilisateur uniquement)
routes.post("/tickets", BookTicket)

//On affiche l'historique des réservations de l'utilisateur connecté
routes.get("/tickets/my", MyTickets)

//on envoie le billet par email
routes.post("/tickets/:id/send-email", SendTicketByEmail)

//On envoie le billet par whatsapp
routes.post("/tickets/:id/send-whatsapp", SendTicketByWhatsApp)

//On annule une réservation
routes.patch("/tickets/:id/cancel", CancelTicket)

export default routes