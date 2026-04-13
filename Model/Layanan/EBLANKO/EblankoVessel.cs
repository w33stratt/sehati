using Model.Common;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;
public class EblankoVessel : BaseEntity<long>
{
    public string Name { get; set; }
    public string Owner { get; set; } // Pemilik / Keagenan
    public decimal? GrossTonnage { get; set; }
    public decimal? LengthOverall { get; set; } // LOA
    public string Flag { get; set; }
    public string CallSign { get; set; }
    public string PortOfOrigin { get; set; }
    public string PortOfDestination { get; set; }
    public DateTime? ArrivalDate { get; set; }
    public DateTime? DepartureDate { get; set; }
    public EblankoVesselVoyageType? VoyageType { get; set; }
    public string PkkNumber { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}
