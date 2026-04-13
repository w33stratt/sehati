using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;
public class EblankoPupServiceInfo : BaseEntity<long>
{
    // Jasa Perkapalan dan Kepelautan
    public string Type { get; set; }
    public decimal Quantity { get; set; }
    public string Unit { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}
