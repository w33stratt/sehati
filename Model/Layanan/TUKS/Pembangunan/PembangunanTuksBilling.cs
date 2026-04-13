using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pembangunan
{
    public class PembangunanTuksBilling : BaseEntity<long>, ILayananBilling<PembangunanTuks, long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public PembangunanTuks Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkBillingId))]
        public SimponiBilling Billing { get; set; }
        public long FkBillingId { get; set; }
    }
}
