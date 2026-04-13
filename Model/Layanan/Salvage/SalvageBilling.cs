using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.Salvage
{
    public class SalvageBilling : BaseEntity<long>, ILayananBilling<Salvage, long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public Salvage Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkBillingId))]
        public SimponiBilling Billing { get; set; }
        public long FkBillingId { get; set; }
    }
}