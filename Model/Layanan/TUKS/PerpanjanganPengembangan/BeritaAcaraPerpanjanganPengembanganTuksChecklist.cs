using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPengembangan;
public class BeritaAcaraPerpanjanganPengembanganTuksChecklist : BaseEntity<long>, ILayananChecklist<BeritaAcaraPerpanjanganPengembanganTuks, long>
{
    public string Key { get; set; }
    public bool? IsValid { get; set; }
    public string Note { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public BeritaAcaraPerpanjanganPengembanganTuks Entity { get; set; }
    public long FkEntityId { get; set; }
}
