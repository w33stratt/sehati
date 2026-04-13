using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Penyesuaian;
public class BeritaAcaraPenyesuaianTersusChecklist : BaseEntity<long>, ILayananChecklist<BeritaAcaraPenyesuaianTersus, long>
{
    public string Key { get; set; }
    public bool? IsValid { get; set; }
    public string Note { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public BeritaAcaraPenyesuaianTersus Entity { get; set; }
    public long FkEntityId { get; set; }
}
