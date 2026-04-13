using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.PembangunanInstalasiPerairan;

public class PembangunanInstalasiPerairanProtection : BaseEntity<long>
{
    public string Description { get; set; }
    public List<PembangunanInstalasiPerairanOtherProtection> OtherDescriptions { get; set; } = [];

    [ForeignKey(nameof(FkEntityId))]
    public PembangunanInstalasiPerairan Entity { get; set; }
    public long FkEntityId { get; set; }
}
