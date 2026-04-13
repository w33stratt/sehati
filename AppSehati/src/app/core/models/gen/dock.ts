import { DockType } from './dockType';
import { DockCoordinate } from './dockCoordinate';
import { DockInfo } from './dockInfo';
import { BaseEntity } from './baseEntity';

export interface Dock extends BaseEntity<number> { 
    name?: string;
    description?: string;
    type?: DockType;
    fkTypeId?: number;
    dockCoordinates?: DockCoordinate[];
    infos?: DockInfo[];
}
