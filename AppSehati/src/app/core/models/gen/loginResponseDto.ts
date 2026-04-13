

export interface LoginResponseDataDto { 
    requestAt?: Date;
    expiresIn?: number;
    tokenType?: string;
    accessToken?: string;
}import { LoginResponseDataDto } from './loginResponseDataDto';

export interface LoginResponseDto { 
    message?: string;
    data?: LoginResponseDataDto;
}
