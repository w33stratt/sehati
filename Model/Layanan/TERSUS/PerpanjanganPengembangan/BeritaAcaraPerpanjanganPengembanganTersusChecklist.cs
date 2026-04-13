using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPengembangan;
public class BeritaAcaraPerpanjanganPengembanganTersusChecklist : BaseEntity<long>, ILayananChecklist<BeritaAcaraPerpanjanganPengembanganTersus, long>
{
    public string Key { get; set; }
    public bool? IsValid { get; set; }
    public string Note { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public BeritaAcaraPerpanjanganPengembanganTersus Entity { get; set; }
    public long FkEntityId { get; set; }
}
