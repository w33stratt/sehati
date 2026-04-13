using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.PembangunanInstalasiPerairan;

public class PembangunanInstalasiPerairanBilling : BaseEntity<long>, ILayananBilling<PembangunanInstalasiPerairan, long>
{
    [ForeignKey(nameof(FkEntityId))]
    public PembangunanInstalasiPerairan Entity { get; set; }
    public long FkEntityId { get; set; }

    [ForeignKey(nameof(FkBillingId))]
    public SimponiBilling Billing { get; set; }
    public long FkBillingId { get; set; }
}
