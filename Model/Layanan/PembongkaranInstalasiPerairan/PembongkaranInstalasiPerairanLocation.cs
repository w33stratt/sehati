using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.PembongkaranInstalasiPerairan;

public class PembongkaranInstalasiPerairanLocation : BaseEntity<long>
{
    public string Description { get; set; }
    public List<PembongkaranInstalasiPerairanCoordinate> Coordinates { get; set; } = [];

    [ForeignKey(nameof(FkEntityId))]
    public PembongkaranInstalasiPerairan Entity { get; set; }
    public long FkEntityId { get; set; }
}
