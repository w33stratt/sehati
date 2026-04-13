using Model.Common;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model;
public class PassengerVesselVoyageTransit : BaseEntity<long>
{
    public DateTime? EstimatedArrivalDate { get; set; } // Arrival at the transit port
    public DateTime? EstimatedDepartureDate { get; set; } // Departure from the transit port

    public DateTime? ActualArrivalDate { get; set; } // Actual arrival at the transit port
    public DateTime? ActualDepartureDate { get; set; } // Actual departure from the transit port

    public int Order { get; set; }

    [ForeignKey(nameof(FkPortId))]
    public PassengerPort Port { get; set; }
    public string FkPortId { get; set; }

    [ForeignKey(nameof(FkVoyageId))]
    public PassengerVesselVoyage Voyage { get; set; }
    public long FkVoyageId { get; set; }
}
