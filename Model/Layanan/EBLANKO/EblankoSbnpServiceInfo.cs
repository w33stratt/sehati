using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;

// Jasa Uang Rambu Kenavigasian
public class EblankoSbnpServiceInfo : BaseEntity<long>
{
    public string Type { get; set; }
    public decimal GrossTonnage { get; set; }
    public string Unit { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}
