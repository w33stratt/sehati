using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Penyesuaian
{
    public class PenyesuaianTuksBilling : BaseEntity<long>, ILayananBilling<PenyesuaianTuks, long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public PenyesuaianTuks Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkBillingId))]
        public SimponiBilling Billing { get; set; }
        public long FkBillingId { get; set; }
    }
}
