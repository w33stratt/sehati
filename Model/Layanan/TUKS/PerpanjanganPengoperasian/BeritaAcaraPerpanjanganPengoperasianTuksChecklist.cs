using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPengoperasian;
public class BeritaAcaraPerpanjanganPengoperasianTuksChecklist : BaseEntity<long>, ILayananChecklist<BeritaAcaraPerpanjanganPengoperasianTuks, long>
{
    public string Key { get; set; }
    public bool? IsValid { get; set; }
    public string Note { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public BeritaAcaraPerpanjanganPengoperasianTuks Entity { get; set; }
    public long FkEntityId { get; set; }
}
