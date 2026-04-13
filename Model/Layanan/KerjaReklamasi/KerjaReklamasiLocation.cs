using Model.Common;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaReklamasi
{
    public class KerjaReklamasiLocation : BaseEntity<long>
    {
        public string Description { get; set; }
        public List<KerjaReklamasiArea> Areas { get; set; } = [];


        [ForeignKey(nameof(FkEntityId))]
        public KerjaReklamasi Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
