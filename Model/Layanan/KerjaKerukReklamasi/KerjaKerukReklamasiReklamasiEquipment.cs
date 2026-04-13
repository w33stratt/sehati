using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.KerjaKerukReklamasi;

public class KerjaKerukReklamasiReklamasiEquipment : BaseEntity<long>
{
    public string Name { get; set; }
    public string Type { get; set; }
    public string Capacity { get; set; }
    public string Amount { get; set; }
    public string Flag { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public KerjaKerukReklamasi Entity { get; set; }
    public long FkEntityId { get; set; }
}
