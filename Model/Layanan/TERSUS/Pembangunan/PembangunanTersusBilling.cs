using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pembangunan
{
    public class PembangunanTersusBilling : BaseEntity<long>, ILayananBilling<PembangunanTersus, long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public PembangunanTersus Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkBillingId))]
        public SimponiBilling Billing { get; set; }
        public long FkBillingId { get; set; }
    }
}
