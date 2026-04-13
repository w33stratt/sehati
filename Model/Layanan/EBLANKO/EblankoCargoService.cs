using Model.Common;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;
public class EblankoCargoService : BaseEntity<long>
{
    public string CargoName { get; set; } // Muatan kapal
    public DateTime? StackingStartDate { get; set; } // Tanggal Mulai Penumpukan
    public DateTime? StackingEndDate { get; set; } // Tanggal Selesai Penumpukan

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}
