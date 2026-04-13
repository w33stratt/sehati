import { PembangunanTuksChecklist } from './pembangunanTuksChecklist';

export interface PembangunanTuksUpdateChecklistDto { 
    checklists?: PembangunanTuksChecklist[];
    permitExpiredMonths?: number | null;
}
