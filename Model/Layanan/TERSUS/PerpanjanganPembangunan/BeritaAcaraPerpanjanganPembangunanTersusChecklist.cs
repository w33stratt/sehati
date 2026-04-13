using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPembangunan;
public class BeritaAcaraPerpanjanganPembangunanTersusChecklist : BaseEntity<long>, ILayananChecklist<BeritaAcaraPerpanjanganPembangunanTersus, long>
{
    public string Key { get; set; }
    public bool? IsValid { get; set; }
    public string Note { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public BeritaAcaraPerpanjanganPembangunanTersus Entity { get; set; }
    public long FkEntityId { get; set; }
}
