using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pengoperasian;
public class BeritaAcaraPengoperasianTuksChecklist : BaseEntity<long>, ILayananChecklist<BeritaAcaraPengoperasianTuks, long>
{
    public string Key { get; set; }
    public bool? IsValid { get; set; }
    public string Note { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public BeritaAcaraPengoperasianTuks Entity { get; set; }
    public long FkEntityId { get; set; }
}
