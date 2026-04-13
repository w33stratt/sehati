using Model.Common;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;

// JASA KAPAL
public class EblankoVesselServiceInfo : BaseEntity<long>
{
    public EblankoVesselServiceType Type { get; set; }
    public string Facility { get; set; }
    public DateTime StartDate { get; set; } // Waktu mulai
    public DateTime EndDate { get; set; } // Waktu selesai
    public decimal? VisitQuantity { get; set; } // jumlah kunjungan / etmal

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}
