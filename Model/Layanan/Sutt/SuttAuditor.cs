using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.Sutt;

public class SuttAuditor: BaseEntity<long>
{
    [ForeignKey(nameof(FkEntityId))]
    public Sutt Entity { get; set; }
    public long FkEntityId { get; set; }

    [ForeignKey(nameof(FkAuditorId))]
    public SatuanKerja Auditor { get; set; }
    public string FkAuditorId { get; set; }
}
