using Model.Common;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaKeruk
{
    public class KerjaKerukArea : BaseEntity<long>
    {
        public string Description { get; set; }
        public List<KerjaKerukCoordinate> Coordinates { get; set; } = [];


        [ForeignKey(nameof(FkEntityId))]
        public KerjaKerukLocation Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
