using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.PembangunanInstalasiPerairan;

public class PembangunanInstalasiPerairanOtherProtection : BaseEntity<long>
{
    public string Description { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public PembangunanInstalasiPerairanProtection Entity { get; set; }
    public long FkEntityId { get; set; }
}
