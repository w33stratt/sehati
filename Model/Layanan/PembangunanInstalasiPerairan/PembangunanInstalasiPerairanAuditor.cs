using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.PembangunanInstalasiPerairan;

public class PembangunanInstalasiPerairanAuditor: BaseEntity<long>
{
    [ForeignKey(nameof(FkEntityId))]
    public PembangunanInstalasiPerairan Entity { get; set; }
    public long FkEntityId { get; set; }

    [ForeignKey(nameof(FkAuditorId))]
    public SatuanKerja Auditor { get; set; }
    public string FkAuditorId { get; set; }
}
