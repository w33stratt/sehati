import { NotificationType } from './notificationType';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface Notification extends BaseEntity<number> { 
    message?: string;
    payload?: string[];
    type?: NotificationType;
    user?: SehatiUser;
    fkUserId?: string;
}
