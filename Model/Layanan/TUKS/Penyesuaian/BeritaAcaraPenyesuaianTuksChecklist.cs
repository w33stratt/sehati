using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Penyesuaian;
public class BeritaAcaraPenyesuaianTuksChecklist : BaseEntity<long>, ILayananChecklist<BeritaAcaraPenyesuaianTuks, long>
{
    public string Key { get; set; }
    public bool? IsValid { get; set; }
    public string Note { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public BeritaAcaraPenyesuaianTuks Entity { get; set; }
    public long FkEntityId { get; set; }
}
