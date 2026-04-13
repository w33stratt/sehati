using Model.Common;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Layanan.EBLANKO;

// PANDU DAN TUNDA KAPAL
public class EblankoBerthingContributionServiceInfo : BaseEntity<long>
{
    public string VesselName { get; set; } //Nama Kapal Pandu/Tunda
    public string ShipName { get; set; } //Nama Kapal
    public string NoInvoice { get; set; }
    public string NoPKK { get; set; }
    public DateTime EntryTime { get; set; }
    public DateTime ExitTime { get; set; }
    public int TotalManeuver { get; set; }
    public string Agent { get; set; }
    public decimal LengthOverall { get; set; }
    public decimal GrossTonnage { get; set; }
    public string Country { get; set; }
    public EblankoBerthingContributionDestinationType DestinationType { get; set; }
    public decimal Fee { get; set; }
    public decimal FivePercentFee { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}
