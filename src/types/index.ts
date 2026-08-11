export interface User {
  _id: string;
  name: string;
  userName: string;
  username?: string;
  email: string;
  isAdmin?: boolean;
  isBlocked?: boolean;
  credits?: number;
  notes?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface Note {
  _id: string;
  name: string;
  paper?: string;
  subject?: string;
  teacher?: string;
  paperCode?: string;
  semester?: string;
  moduleNumber?: string;
  uploadedBy?: string;
  uploadedOn?: string;
  noteUrl?: string;
  price?: number;
}

export interface CreditRequest {
  _id: string;
  userName: string;
  amountPaid: number;
  creditsRequested?: number;
  creditsToAdd?: number;
  requestDate?: string;
  requestedAt?: string;
  status?: string;
}
