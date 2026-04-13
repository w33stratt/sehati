using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.PemanfaatanInstalasiPerairan;

public class PemanfaatanInstalasiPerairanChecklist
    : BaseEntity<long>, ILayananChecklist<PemanfaatanInstalasiPerairan, long>
{
    public string Key { get; set; }
    public bool? IsValid { get; set; }
    public string Note { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public PemanfaatanInstalasiPerairan Entity { get; set; }
    public long FkEntityId { get; set; }
}
