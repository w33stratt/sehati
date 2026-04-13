using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPengoperasian
{
    public class PerpanjanganPengoperasianTuksChecklist : BaseEntity<long>, ILayananChecklist<PerpanjanganPengoperasianTuks, long>
    {
        public string Key { get; set; }
        public bool? IsValid { get; set; }
        public string Note { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPengoperasianTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
