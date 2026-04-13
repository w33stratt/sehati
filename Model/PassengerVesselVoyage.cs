using Model.Common;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model;
public class PassengerVesselVoyage : BaseEntity<long>
{
    public string VesselName { get; set; }
    public string VesselCallSign { get; set; }
    public string RouteNumber { get; set; }
    public PassengerVesselVoyageRouteType? RouteType { get; set; }

    public DateTime EstimatedArrivalDate { get; set; }
    public DateTime EstimatedDepartureDate { get; set; }

    public DateTime? ActualArrivalDate { get; set; }
    public DateTime? ActualDepartureDate { get; set; }

    public decimal? VesselGrossTonnage { get; set; }
    public decimal? VesselPassengerCapacity { get; set; }

    [ForeignKey(nameof(FkOwnerId))]
    public Company Owner { get; set; }
    public string FkOwnerId { get; set; }

    [ForeignKey(nameof(FkPortOfOriginId))]
    public PassengerPort PortOfOrigin { get; set; }
    public string FkPortOfOriginId { get; set; }

    [ForeignKey(nameof(FkPortOfDestinationId))]
    public PassengerPort PortOfDestination { get; set; }
    public string FkPortOfDestinationId { get; set; }

    public List<PassengerVesselVoyageTransit> Transits { get; set; }
}
