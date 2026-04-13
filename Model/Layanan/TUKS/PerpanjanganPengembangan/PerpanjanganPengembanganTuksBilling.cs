using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPengembangan
{
    public class PerpanjanganPengembanganTuksBilling : BaseEntity<long>, ILayananBilling<PerpanjanganPengembanganTuks, long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPengembanganTuks Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkBillingId))]
        public SimponiBilling Billing { get; set; }
        public long FkBillingId { get; set; }
    }
}
