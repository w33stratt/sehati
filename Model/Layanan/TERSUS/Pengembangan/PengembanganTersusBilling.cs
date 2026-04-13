using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pengembangan
{
    public class PengembanganTersusBilling : BaseEntity<long>, ILayananBilling<PengembanganTersus, long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public PengembanganTersus Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkBillingId))]
        public SimponiBilling Billing { get; set; }
        public long FkBillingId { get; set; }
    }
}
