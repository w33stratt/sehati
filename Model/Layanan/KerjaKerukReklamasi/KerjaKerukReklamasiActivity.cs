using Model.Common;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaKerukReklamasi
{
    public class KerjaKerukReklamasiActivity : BaseEntity<long>
    {
        public DredgingLocationType DredgingLocationType { get; set; }
        public List<KerjaKerukReklamasiSpecification> Specifications { get; set; } = [];
        public string Description { get; set; }


        [ForeignKey(nameof(FkEntityId))]
        public KerjaKerukReklamasi Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
