import { PassengerPort } from './passengerPort';
import { PassengerVesselVoyage } from './passengerVesselVoyage';
import { BaseEntity } from './baseEntity';

export interface PassengerVesselVoyageTransit extends BaseEntity<number> { 
    estimatedArrivalDate?: Date | null;
    estimatedDepartureDate?: Date | null;
    actualArrivalDate?: Date | null;
    actualDepartureDate?: Date | null;
    order?: number;
    port?: PassengerPort;
    fkPortId?: string;
    voyage?: PassengerVesselVoyage;
    fkVoyageId?: number;
}
