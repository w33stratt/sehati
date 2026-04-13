using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPengoperasian
{
    public class PerpanjanganPengoperasianTuksBilling : BaseEntity<long>, ILayananBilling<PerpanjanganPengoperasianTuks, long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPengoperasianTuks Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkBillingId))]
        public SimponiBilling Billing { get; set; }
        public long FkBillingId { get; set; }
    }
}
