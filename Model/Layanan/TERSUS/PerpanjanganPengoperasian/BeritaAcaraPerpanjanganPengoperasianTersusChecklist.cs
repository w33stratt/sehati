using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPengoperasian;
public class BeritaAcaraPerpanjanganPengoperasianTersusChecklist : BaseEntity<long>, ILayananChecklist<BeritaAcaraPerpanjanganPengoperasianTersus, long>
{
    public string Key { get; set; }
    public bool? IsValid { get; set; }
    public string Note { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public BeritaAcaraPerpanjanganPengoperasianTersus Entity { get; set; }
    public long FkEntityId { get; set; }
}
