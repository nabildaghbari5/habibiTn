// Registration Request Models
export interface PrestataireRegistrationRequest {
  fullName: string;
  phoneNumber: string;
  email: string;
  password: string;
  businessName: string;
  category: string;
}

export interface ClientRegistrationRequest {
  fullName: string;
  phoneNumber: string;
  weddingYear?: number;
  weddingMonth?: number;
  clientRole: ClientRole;
}

export enum ClientRole {
  MARIEE = 'MARIEE',
  MARIE = 'MARIE',
  AUTRES = 'AUTRES'
}

export enum Role {
  ADMIN = 'ADMIN',
  CLIENT = 'CLIENT',
  PRESTATAIRE = 'PRESTATAIRE'
}

// Response DTOs
export interface PrestataireProfileDto {
  id?: number;
  fullName?: string;
  email?: string;
  businessName?: string;
  category?: string;
  phoneNumber?: string;
  [key: string]: any; // Pour permettre d'autres propriétés du DTO
}

export interface ClientProfileDto {
  id?: number;
  fullName?: string;
  phoneNumber?: string;
  weddingYear?: number;
  weddingMonth?: number;
  clientRole?: ClientRole;
  [key: string]: any; // Pour permettre d'autres propriétés du DTO
}

// Authentication Models
export interface AuthenticationRequest {
  login: string; // email or phone
  password?: string; // optional for client, required for prestataire
  userType: Role; // CLIENT | PRESTATAIRE
}

export interface AuthenticationResponse {
  token: string;
  refreshToken: string;
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  role: Role;
}

