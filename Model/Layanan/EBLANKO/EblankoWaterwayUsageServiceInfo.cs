using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;

// Jasa Pengunaan Perairan
public class EblankoWaterwayUsageServiceInfo : BaseEntity<long>
{
    public string Type { get; set; }
    public string Description { get; set; }
    public decimal Quantity { get; set; }
    public string Unit { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}
