import { DjplRegion } from './djplRegion';

export interface DjplRegion { 
    id?: string;
    type?: number;
    isCapital?: boolean;
    kemenkeuAdministrativeAreaLevel1Code?: string;
    isKelurahan?: boolean;
    name?: string;
    parentId?: string;
    description?: string;
    children?: DjplRegion[];
    parent?: DjplRegion;
}
