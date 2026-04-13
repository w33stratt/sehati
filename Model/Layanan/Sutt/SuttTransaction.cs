using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.Sutt;

public class SuttTransaction : BaseEntity<long>,
    ILayananTransaction<Sutt, long, SuttStatus>
{
    public SuttStatus Status { get; set; }
    public long ProcessInstanceKey { get; set; }
    public long ProcessInstanceVersion { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public Sutt Entity { get; set; }
    public long FkEntityId { get; set; }
}
