using Model.Common;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaKeruk
{
    public class KerjaKerukActivity : BaseEntity<long>
    {
        public DredgingLocationType DredgingLocationType { get; set; }
        public List<KerjaKerukSpecification> Specifications { get; set; } = [];
        public string Description { get; set; }


        [ForeignKey(nameof(FkEntityId))]
        public KerjaKeruk Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
