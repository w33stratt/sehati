using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaReklamasi
{
    public class KerjaReklamasiAuditor : BaseEntity<long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public KerjaReklamasi Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkAuditorId))]
        public SatuanKerja Auditor { get; set; }
        public string FkAuditorId { get; set; }
    }
}
