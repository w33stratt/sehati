import { PassengerVesselVoyageRouteType } from './passengerVesselVoyageRouteType';
import { Company } from './company';
import { PassengerPort } from './passengerPort';
import { PassengerVesselVoyageTransit } from './passengerVesselVoyageTransit';
import { BaseEntity } from './baseEntity';

export interface PassengerVesselVoyage extends BaseEntity<number> { 
    vesselName?: string;
    vesselCallSign?: string;
    routeNumber?: string;
    routeType?: PassengerVesselVoyageRouteType;
    estimatedArrivalDate?: Date;
    estimatedDepartureDate?: Date;
    actualArrivalDate?: Date | null;
    actualDepartureDate?: Date | null;
    vesselGrossTonnage?: number | null;
    vesselPassengerCapacity?: number | null;
    owner?: Company;
    fkOwnerId?: string;
    portOfOrigin?: PassengerPort;
    fkPortOfOriginId?: string;
    portOfDestination?: PassengerPort;
    fkPortOfDestinationId?: string;
    transits?: PassengerVesselVoyageTransit[];
}
