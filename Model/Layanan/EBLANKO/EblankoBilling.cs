using Model.Common;
using Model.Layanan.TERSUS.Pembangunan;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;
public class EblankoBilling : BaseEntity<long>, ILayananBilling<Eblanko, long>
{
    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }

    [ForeignKey(nameof(FkBillingId))]
    public SimponiBilling Billing { get; set; }
    public long FkBillingId { get; set; }
}
