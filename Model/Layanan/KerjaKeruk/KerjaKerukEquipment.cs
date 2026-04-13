using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaKeruk
{
    public class KerjaKerukEquipment : BaseEntity<long>
    {
        public string Name { get; set; }
        public string Type { get; set; }
        public string Capacity { get; set; }
        public string Amount { get; set; }
        public string Flag { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public KerjaKeruk Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
