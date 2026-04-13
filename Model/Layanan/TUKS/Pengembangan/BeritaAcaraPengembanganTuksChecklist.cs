using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pengembangan;
public class BeritaAcaraPengembanganTuksChecklist : BaseEntity<long>, ILayananChecklist<BeritaAcaraPengembanganTuks, long>
{
    public string Key { get; set; }
    public bool? IsValid { get; set; }
    public string Note { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public BeritaAcaraPengembanganTuks Entity { get; set; }
    public long FkEntityId { get; set; }
}
