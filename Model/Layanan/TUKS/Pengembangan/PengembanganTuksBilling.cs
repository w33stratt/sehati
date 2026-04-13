using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pengembangan
{
    public class PengembanganTuksBilling : BaseEntity<long>, ILayananBilling<PengembanganTuks, long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public PengembanganTuks Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkBillingId))]
        public SimponiBilling Billing { get; set; }
        public long FkBillingId { get; set; }
    }
}
