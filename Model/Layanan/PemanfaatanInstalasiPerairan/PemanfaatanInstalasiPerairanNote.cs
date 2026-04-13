using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.PemanfaatanInstalasiPerairan;

public class PemanfaatanInstalasiPerairanNote : BaseEntity<long>,
    ILayananNote<PemanfaatanInstalasiPerairan, long, PemanfaatanInstalasiPerairanStatus>
{
    public string Note { get; set; }
    public string Author { get; set; }
    public PemanfaatanInstalasiPerairanStatus Status { get; set; }
    public bool IsPublic { get; set; }
    public bool IsAction { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public PemanfaatanInstalasiPerairan Entity { get; set; }
    public long FkEntityId { get; set; }
}
