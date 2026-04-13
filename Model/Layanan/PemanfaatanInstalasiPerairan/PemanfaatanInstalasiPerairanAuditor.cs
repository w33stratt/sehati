using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.PemanfaatanInstalasiPerairan;

public class PemanfaatanInstalasiPerairanAuditor: BaseEntity<long>
{
    [ForeignKey(nameof(FkEntityId))]
    public PemanfaatanInstalasiPerairan Entity { get; set; }
    public long FkEntityId { get; set; }

    [ForeignKey(nameof(FkAuditorId))]
    public SatuanKerja Auditor { get; set; }
    public string FkAuditorId { get; set; }
}
