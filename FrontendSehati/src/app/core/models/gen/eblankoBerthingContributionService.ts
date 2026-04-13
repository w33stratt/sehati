import { EblankoBerthingSubCategory } from './eblankoBerthingSubCategory';
import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoBerthingContributionService extends BaseEntity<number> { 
    startDate?: Date;
    endDate?: Date;
    subCategory?: EblankoBerthingSubCategory;
    entity?: Eblanko;
    fkEntityId?: number;
}
