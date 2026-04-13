using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;
public class EblankoStevedoringServiceInfo : BaseEntity<long>
{
    public EblankoCargoClassification CargoClassification { get; set; }
    public string CargoName { get; set; }
    public decimal CargoQuantity { get; set; }
    public string CargoUnit { get; set; }
    public long WorkerQuantity { get; set; }
    public string Equipment { get; set; }
    public bool IsLoading { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}
