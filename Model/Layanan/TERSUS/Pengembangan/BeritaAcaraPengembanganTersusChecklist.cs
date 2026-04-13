using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pengembangan;
public class BeritaAcaraPengembanganTersusChecklist : BaseEntity<long>, ILayananChecklist<BeritaAcaraPengembanganTersus, long>
{
    public string Key { get; set; }
    public bool? IsValid { get; set; }
    public string Note { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public BeritaAcaraPengembanganTersus Entity { get; set; }
    public long FkEntityId { get; set; }
}
