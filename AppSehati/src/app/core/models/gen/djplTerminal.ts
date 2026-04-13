import { DjplPort } from './djplPort';

export interface DjplTerminal { 
    id?: string;
    code?: string;
    name?: string;
    fkPortId?: string;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
    port?: DjplPort;
}
