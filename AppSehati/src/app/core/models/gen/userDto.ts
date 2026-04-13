import { ClaimDto } from './claimDto';

export interface UserDto { 
    id?: string;
    userName?: string;
    email?: string;
    phoneNumber?: string;
    fullName?: string;
    djplUserId?: string;
    isActive?: boolean;
    password?: string;
    passwordRepeat?: string;
    passwordOld?: string;
    claims?: ClaimDto[];
    fkCompanyId?: string;
    fkEmployeeId?: string;
}
