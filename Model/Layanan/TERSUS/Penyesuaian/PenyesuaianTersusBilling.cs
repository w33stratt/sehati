using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Penyesuaian
{
    public class PenyesuaianTersusBilling : BaseEntity<long>, ILayananBilling<PenyesuaianTersus, long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public PenyesuaianTersus Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkBillingId))]
        public SimponiBilling Billing { get; set; }
        public long FkBillingId { get; set; }
    }
}
