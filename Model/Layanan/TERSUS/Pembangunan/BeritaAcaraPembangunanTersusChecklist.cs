using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pembangunan;
public class BeritaAcaraPembangunanTersusChecklist : BaseEntity<long>, ILayananChecklist<BeritaAcaraPembangunanTersus, long>
{
    public string Key { get; set; }
    public bool? IsValid { get; set; }
    public string Note { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public BeritaAcaraPembangunanTersus Entity { get; set; }
    public long FkEntityId { get; set; }
}
