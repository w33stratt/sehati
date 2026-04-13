using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.PembongkaranInstalasiPerairan;

public class PembongkaranInstalasiPerairanBilling : BaseEntity<long>, ILayananBilling<PembongkaranInstalasiPerairan, long>
{
    [ForeignKey(nameof(FkEntityId))]
    public PembongkaranInstalasiPerairan Entity { get; set; }
    public long FkEntityId { get; set; }

    [ForeignKey(nameof(FkBillingId))]
    public SimponiBilling Billing { get; set; }
    public long FkBillingId { get; set; }
}
