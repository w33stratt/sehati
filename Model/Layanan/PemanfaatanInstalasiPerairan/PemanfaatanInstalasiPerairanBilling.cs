using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.PemanfaatanInstalasiPerairan;

public class PemanfaatanInstalasiPerairanBilling : BaseEntity<long>, ILayananBilling<PemanfaatanInstalasiPerairan, long>
{
    [ForeignKey(nameof(FkEntityId))]
    public PemanfaatanInstalasiPerairan Entity { get; set; }
    public long FkEntityId { get; set; }

    [ForeignKey(nameof(FkBillingId))]
    public SimponiBilling Billing { get; set; }
    public long FkBillingId { get; set; }
}
