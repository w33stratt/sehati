using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pembangunan;
public class BeritaAcaraPembangunanTuksChecklist : BaseEntity<long>, ILayananChecklist<BeritaAcaraPembangunanTuks, long>
{
    public string Key { get; set; }
    public bool? IsValid { get; set; }
    public string Note { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public BeritaAcaraPembangunanTuks Entity { get; set; }
    public long FkEntityId { get; set; }
}
