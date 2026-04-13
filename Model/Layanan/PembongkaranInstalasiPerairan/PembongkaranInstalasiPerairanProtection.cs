using Model.Common;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.PembongkaranInstalasiPerairan;

public class PembongkaranInstalasiPerairanProtection : BaseEntity<long>
{
    public string Description { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public PembongkaranInstalasiPerairan Entity { get; set; }
    public long FkEntityId { get; set; }
}
