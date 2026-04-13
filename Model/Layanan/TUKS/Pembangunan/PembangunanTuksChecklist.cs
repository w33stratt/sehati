using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pembangunan
{
    public class PembangunanTuksChecklist : BaseEntity<long>, ILayananChecklist<PembangunanTuks, long>
    {
        public string Key { get; set; }
        public bool? IsValid { get; set; }
        public string Note { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PembangunanTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
