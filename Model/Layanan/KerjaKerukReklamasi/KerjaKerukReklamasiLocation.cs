using Model.Common;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaKerukReklamasi
{
    public class KerjaKerukReklamasiLocation : BaseEntity<long>
    {
        public string Description { get; set; }
        public List<KerjaKerukReklamasiArea> Areas { get; set; } = [];


        [ForeignKey(nameof(FkEntityId))]
        public KerjaKerukReklamasi Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
