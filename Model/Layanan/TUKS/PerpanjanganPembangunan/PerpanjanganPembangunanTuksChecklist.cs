using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPembangunan
{
    public class PerpanjanganPembangunanTuksChecklist : BaseEntity<long>, ILayananChecklist<PerpanjanganPembangunanTuks, long>
    {
        public string Key { get; set; }
        public bool? IsValid { get; set; }
        public string Note { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPembangunanTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
