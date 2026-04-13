using Model.Common;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaKeruk
{
    public class KerjaKerukLocation : BaseEntity<long>
    {
        public string Description { get; set; }
        public List<KerjaKerukArea> Areas { get; set; } = [];


        [ForeignKey(nameof(FkEntityId))]
        public KerjaKeruk Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
