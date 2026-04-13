import { BaseEntity } from './baseEntity';

export interface Signer extends BaseEntity<number> { 
    nik?: string;
    name?: string;
    isPlt?: boolean;
    isPlh?: boolean;
    role?: string;
}
