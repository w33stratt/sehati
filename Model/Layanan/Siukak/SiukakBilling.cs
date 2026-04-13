using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.Siukak
{
    public class SiukakBilling : BaseEntity<long>, ILayananBilling<Siukak, long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public Siukak Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkBillingId))]
        public SimponiBilling Billing { get; set; }
        public long FkBillingId { get; set; }
    }
}