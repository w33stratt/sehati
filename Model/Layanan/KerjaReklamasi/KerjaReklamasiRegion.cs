using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.KerjaReklamasi;

public class KerjaReklamasiRegion : BaseEntity<long>
{
    public string Description { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public KerjaReklamasi Entity { get; set; }
    public long FkEntityId { get; set; }

    [ForeignKey(nameof(FkRegionId))]
    public Region Region { get; set; }
    public string FkRegionId { get; set; }
}
