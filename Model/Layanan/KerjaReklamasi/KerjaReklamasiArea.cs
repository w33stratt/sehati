using Model.Common;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaReklamasi
{
    public class KerjaReklamasiArea : BaseEntity<long>
    {
        public string Description { get; set; }
        public List<KerjaReklamasiCoordinate> Coordinates { get; set; } = [];


        [ForeignKey(nameof(FkEntityId))]
        public KerjaReklamasiLocation Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
