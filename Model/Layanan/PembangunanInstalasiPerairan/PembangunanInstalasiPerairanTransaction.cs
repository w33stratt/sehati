using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.PembangunanInstalasiPerairan;

public class PembangunanInstalasiPerairanTransaction : BaseEntity<long>,
    ILayananTransaction<PembangunanInstalasiPerairan, long, PembangunanInstalasiPerairanStatus>
{
    public PembangunanInstalasiPerairanStatus Status { get; set; }
    public long ProcessInstanceKey { get; set; }
    public long ProcessInstanceVersion { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public PembangunanInstalasiPerairan Entity { get; set; }
    public long FkEntityId { get; set; }
}
