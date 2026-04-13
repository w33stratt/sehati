using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.KerjaKerukReklamasi;

public class KerjaKerukReklamasiReklamasiRegion : BaseEntity<long>
{
    public string Description { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public KerjaKerukReklamasi Entity { get; set; }
    public long FkEntityId { get; set; }

    [ForeignKey(nameof(FkRegionId))]
    public Region Region { get; set; }
    public string FkRegionId { get; set; }
}
