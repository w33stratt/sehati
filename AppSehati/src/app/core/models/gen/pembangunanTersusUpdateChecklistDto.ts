import { PembangunanTersusChecklist } from './pembangunanTersusChecklist';

export interface PembangunanTersusUpdateChecklistDto { 
    checklists?: PembangunanTersusChecklist[];
    permitExpiredMonths?: number | null;
}
