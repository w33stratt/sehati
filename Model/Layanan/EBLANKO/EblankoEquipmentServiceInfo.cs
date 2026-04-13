using Model.Common;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;

// JASA ALAT
public class EblankoEquipmentServiceInfo : BaseEntity<long>
{
    public string Type { get; set; }
    public string Description { get; set; }
    public DateTime StartDate { get; set; } // Waktu mulai pelayanan
    public DateTime EndDate { get; set; } // Waktu selesai pelayanan

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}
