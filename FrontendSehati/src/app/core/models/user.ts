export interface User {
  email?: string;
  role?: string[];
  access?: { [key: string]: number[] };
  nameid?: string;
  aud?: string;
  iss?: string;
  exp?: number;
  iat?: number;
  nbf?: number;
  external?: string;
  unique_name?: string;
  full_name?: string;  
  username: string;
  nib?: string;
  nip?: string;
  nik?: string;
}