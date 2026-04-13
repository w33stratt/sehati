using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pembangunan
{
    public class PembangunanTersusChecklist : BaseEntity<long>, ILayananChecklist<PembangunanTersus, long>
    {
        public string Key { get; set; }
        public bool? IsValid { get; set; }
        public string Note { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PembangunanTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
