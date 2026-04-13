using Model.Common;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;
public class EblankoMasterCableService : BaseEntity<long>
{
    public DateTime? BerthingStartDate { get; set; } // Waktu kapal sandar
    public string Position { get; set; }
    public DateTime? SentDate { get; set; } // Waktu kirim telegram
    public string CaptainNews { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}
