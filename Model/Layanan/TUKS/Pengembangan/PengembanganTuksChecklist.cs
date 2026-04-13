using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pengembangan
{
    public class PengembanganTuksChecklist : BaseEntity<long>, ILayananChecklist<PengembanganTuks, long>
    {
        public string Key { get; set; }
        public bool? IsValid { get; set; }
        public string Note { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PengembanganTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
