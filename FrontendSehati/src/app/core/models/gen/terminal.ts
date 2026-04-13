import { Port } from './port';

export interface Terminal { 
    id?: string;
    code?: string;
    name?: string;
    port?: Port;
    fkPortId?: string;
}
