using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPembangunan;
public class BeritaAcaraPerpanjanganPembangunanTuksChecklist : BaseEntity<long>, ILayananChecklist<BeritaAcaraPerpanjanganPembangunanTuks, long>
{
    public string Key { get; set; }
    public bool? IsValid { get; set; }
    public string Note { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public BeritaAcaraPerpanjanganPembangunanTuks Entity { get; set; }
    public long FkEntityId { get; set; }
}
