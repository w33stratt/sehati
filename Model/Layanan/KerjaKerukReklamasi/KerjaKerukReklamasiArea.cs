using Model.Common;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaKerukReklamasi
{
    public class KerjaKerukReklamasiArea : BaseEntity<long>
    {
        public string Description { get; set; }
        public List<KerjaKerukReklamasiCoordinate> Coordinates { get; set; } = [];


        [ForeignKey(nameof(FkEntityId))]
        public KerjaKerukReklamasiLocation Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
