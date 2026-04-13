using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPengoperasian
{
    public class PerpanjanganPengoperasianTersusBilling : BaseEntity<long>, ILayananBilling<PerpanjanganPengoperasianTersus, long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPengoperasianTersus Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkBillingId))]
        public SimponiBilling Billing { get; set; }
        public long FkBillingId { get; set; }
    }
}
