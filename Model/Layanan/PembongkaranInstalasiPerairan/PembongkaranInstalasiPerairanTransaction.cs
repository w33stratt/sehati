using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.PembongkaranInstalasiPerairan;

public class PembongkaranInstalasiPerairanTransaction : BaseEntity<long>,
    ILayananTransaction<PembongkaranInstalasiPerairan, long, PembongkaranInstalasiPerairanStatus>
{
    public PembongkaranInstalasiPerairanStatus Status { get; set; }
    public long ProcessInstanceKey { get; set; }
    public long ProcessInstanceVersion { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public PembongkaranInstalasiPerairan Entity { get; set; }
    public long FkEntityId { get; set; }
}
