using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;

// JASA VESSEL TRAFIC SERVICE
public class EblankoVesselTrafficServiceInfo : BaseEntity<long>
{
    public string Type { get; set; }
    public int VesselQuantity { get; set; }
    public string Unit { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}
