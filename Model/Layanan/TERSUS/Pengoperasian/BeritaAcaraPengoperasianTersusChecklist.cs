using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pengoperasian;
public class BeritaAcaraPengoperasianTersusChecklist : BaseEntity<long>, ILayananChecklist<BeritaAcaraPengoperasianTersus, long>
{
    public string Key { get; set; }
    public bool? IsValid { get; set; }
    public string Note { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public BeritaAcaraPengoperasianTersus Entity { get; set; }
    public long FkEntityId { get; set; }
}
