//Crear los tipos de autenticación
//Propósito. Representar identidades, entradas, respuestas y estados sin usar any.
//Las fechas son string en el navegador porque JSON no transporta objetos Date. El rol solo admite user o admin.
export type UserRole = "user" | "admin";
export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}
export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}
export interface LoginCredentials {
  email: string;
  password: string;
}
export interface RegisterData {
  user: AuthUser;
}
export interface LoginData {
  user: AuthUser;
  accessToken: string;
  tokenType: "Bearer";
  expiresIn: string;
}
export interface MeData {
  user: AuthUser;
}
export type AuthStatus = "checking" | "anonymous" | "authenticated" | "error";
