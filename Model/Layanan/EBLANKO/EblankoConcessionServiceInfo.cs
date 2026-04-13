using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;
public class EblankoConcessionServiceInfo : BaseEntity<long>
{
    public string Type { get; set; }
    public decimal GrossIncome { get; set; }
    public string Unit { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}
