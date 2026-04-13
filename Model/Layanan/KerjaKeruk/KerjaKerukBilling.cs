using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaKeruk
{
    public class KerjaKerukBilling : BaseEntity<long>, ILayananBilling<KerjaKeruk, long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public KerjaKeruk Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkBillingId))]
        public SimponiBilling Billing { get; set; }
        public long FkBillingId { get; set; }
    }
}