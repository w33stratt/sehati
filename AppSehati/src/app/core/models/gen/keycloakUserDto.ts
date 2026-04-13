import { KeycloakCredentialDto } from './keycloakCredentialDto';

export interface KeycloakUserDto { 
    id?: string;
    username?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    emailVerified?: boolean;
    enabled?: boolean;
    realmRoles?: string[];
    credentials?: KeycloakCredentialDto[];
    attributes?: Record<string, any>;
    requiredActions?: string[];
}
