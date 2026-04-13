using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.Sutt;

public class SuttBilling : BaseEntity<long>, ILayananBilling<Sutt, long>
{
    [ForeignKey(nameof(FkEntityId))]
    public Sutt Entity { get; set; }
    public long FkEntityId { get; set; }

    [ForeignKey(nameof(FkBillingId))]
    public SimponiBilling Billing { get; set; }
    public long FkBillingId { get; set; }
}
