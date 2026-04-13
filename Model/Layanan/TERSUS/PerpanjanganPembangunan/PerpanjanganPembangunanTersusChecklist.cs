using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPembangunan
{
    public class PerpanjanganPembangunanTersusChecklist : BaseEntity<long>, ILayananChecklist<PerpanjanganPembangunanTersus, long>
    {
        public string Key { get; set; }
        public bool? IsValid { get; set; }
        public string Note { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPembangunanTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
