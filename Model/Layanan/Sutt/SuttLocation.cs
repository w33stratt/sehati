using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.Sutt;

public class SuttLocation : BaseEntity<long>
{
    public string Description { get; set; }
    public List<SuttCoordinate> Coordinates { get; set; } = [];

    [ForeignKey(nameof(FkEntityId))]
    public Sutt Entity { get; set; }
    public long FkEntityId { get; set; }
}
