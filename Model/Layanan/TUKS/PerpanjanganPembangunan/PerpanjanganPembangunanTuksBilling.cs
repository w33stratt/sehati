using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPembangunan
{
    public class PerpanjanganPembangunanTuksBilling : BaseEntity<long>, ILayananBilling<PerpanjanganPembangunanTuks, long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPembangunanTuks Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkBillingId))]
        public SimponiBilling Billing { get; set; }
        public long FkBillingId { get; set; }
    }
}
