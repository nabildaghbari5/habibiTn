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

export interface ClientProfileDto {
  id: number;
  phoneNumber: string;
  email: string;
  weddingYear?: number;
  weddingMonth?: number;
  clientRole?: string;
}

export interface PrestataireProfileDto {
  id: number;
  email: string;
  phoneNumber: string;
  businessName: string;
  category: string;
}

export type ROLE = 'CLIENT' | 'PRESTATAIRE';

export interface UserDto {
  id: number;
  fullName: string;
  phoneNumber: string;
  role: Role;
  prestataireProfile?: PrestataireProfileDto;
  clientProfile?: ClientProfileDto;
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
  fullName: string;
  phoneNumber: string;
  email: string;
  role: Role;
}

export interface ConnectedUser {
  id: number;
  fullName: string;
  phoneNumber: string;
  role: Role;
}
