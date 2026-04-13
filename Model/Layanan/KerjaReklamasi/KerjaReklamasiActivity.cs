using Model.Common;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaReklamasi
{
    public class KerjaReklamasiActivity : BaseEntity<long>
    {
        public DredgingLocationType DredgingLocationType { get; set; }
        public List<KerjaReklamasiSpecification> Specifications { get; set; } = [];
        public decimal MaterialVolume { get; set; } // m3
        public string Description { get; set; }


        [ForeignKey(nameof(FkEntityId))]
        public KerjaReklamasi Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
