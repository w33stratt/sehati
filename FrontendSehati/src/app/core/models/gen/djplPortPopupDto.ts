import { DjplPort } from './djplPort';

export interface DjplPortPopupDto extends DjplPort { 
    satuanKerjaName?: string;
    vesselArrivalCount?: number;
    vesselDepartureCount?: number;
    vesselInPortCount?: number;
}
