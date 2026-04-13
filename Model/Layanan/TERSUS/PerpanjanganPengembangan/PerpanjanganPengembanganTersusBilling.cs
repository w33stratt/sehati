using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPengembangan
{
    public class PerpanjanganPengembanganTersusBilling : BaseEntity<long>, ILayananBilling<PerpanjanganPengembanganTersus, long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPengembanganTersus Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkBillingId))]
        public SimponiBilling Billing { get; set; }
        public long FkBillingId { get; set; }
    }
}
