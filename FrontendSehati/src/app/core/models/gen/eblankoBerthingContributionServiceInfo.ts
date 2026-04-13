import { EblankoBerthingContributionDestinationType } from './eblankoBerthingContributionDestinationType';
import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoBerthingContributionServiceInfo extends BaseEntity<number> { 
    vesselName?: string;
    shipName?: string;
    noInvoice?: string;
    noPKK?: string;
    entryTime?: Date;
    exitTime?: Date;
    totalManeuver?: number;
    agent?: string;
    lengthOverall?: number;
    grossTonnage?: number;
    country?: string;
    destinationType?: EblankoBerthingContributionDestinationType;
    fee?: number;
    fivePercentFee?: number;
    entity?: Eblanko;
    fkEntityId?: number;
}
