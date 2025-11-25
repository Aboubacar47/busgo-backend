import mongoose, { ObjectId, Types } from "mongoose";

export interface MessageType {
  id: number;
  text: string;
  sender: string;
  time: string;
  sendDate: Date;
}

export interface UsersType {
  uid: string;
  name: string;
  role: string;
  email: string;
  tel?: string;
  status?: string;
  password?: string;
  avatarUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface AgenciesListType {
  name: string;
  address: string;
  phone: string;
  email: string;
  password: string;
  role: string;
  firebaseUid: string,
  status: string,
  verificationToken?: string;
  avatarUrl?: string;
  updatedAt?: Date;
}

export interface RouteType {
  departure: string;
  arrival: string;
  date: Date;
  time: string;
  price: number;
  agency: Object; // id de l'agence
  seats: number;
  busType?: string;
  duration?: string;
  statut: string;
  bookingsCount: number;
  popularity?: number
}

export interface TicketType {
  _id?: ObjectId;
  userId: ObjectId;
  agencyId: ObjectId;
  routeId: ObjectId;
  seatNumber: string;
  paymentStatus: "pending" | "paid" | "cancelled";
  ticketCode: string;
  pdfUrl?: string;
  whatsappStatus?: "sent" | "failed";
  notificationStatus?: "sent" | "pending";
  createdAt?: Date;
}

export interface BusType {
  _id?: ObjectId;
  numero: string;
  capacite: number;
  etat: string;
  agencyId: string;
}

export interface IAdmin extends Document {
  email: string;
  password: string;
  name: string;
  comparePassword(candidatePassword: string): Promise<boolean>;
}


export interface IReservation extends Document {
  clientId: string;
  agencyId: string;
  routeId: string;
  status: "pending" | "confirmed" | "cancelled";
  seats: number;
  paymentStatus: "pending" | "paid" | "failed";
  clientInfo: {
    fullName: string;
    email: string;
    phone: string;
    whatsapp: string;
    emergencyContact?: string;
    idNumber?: string;
  };
  totalAmount: number;
  ticketCode?: string;
  pdfUrl?: string;
  emailSent: boolean;
  whatsappSent: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface NotificationData {
  userIds: string[]; // Firebase UIDs
  title: string;
  message: string;
  data?: Record<string, any>; // Données supplémentaires
}


export interface BookingType {        
  route: Types.ObjectId;  // ID du trajet
  user: Types.ObjectId;           // ID de l’utilisateur (string)
  seats?: number;
  status?: "pending" | "confirmed" | "cancelled";
  paymentStatus?: "pending" | "paid" | "failed";
  totalAmount?: number;
  ticketCode?: string;
  pdfUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}



