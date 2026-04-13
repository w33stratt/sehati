using Model.Common;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;
public class EblankoStevedoringService : BaseEntity<long>
{
    public DateTime StartDate { get; set; } // Tanggal Mulai Bongkar Muat
    public DateTime EndDate { get; set; } // Tanggal Selesai Bongkar Muat
    public EblankoBerthingLocation BerthingLocation { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}
