using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.PemanfaatanInstalasiPerairan;

public class PemanfaatanInstalasiPerairanTransaction : BaseEntity<long>,
    ILayananTransaction<PemanfaatanInstalasiPerairan, long, PemanfaatanInstalasiPerairanStatus>
{
    public PemanfaatanInstalasiPerairanStatus Status { get; set; }
    public long ProcessInstanceKey { get; set; }
    public long ProcessInstanceVersion { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public PemanfaatanInstalasiPerairan Entity { get; set; }
    public long FkEntityId { get; set; }
}
