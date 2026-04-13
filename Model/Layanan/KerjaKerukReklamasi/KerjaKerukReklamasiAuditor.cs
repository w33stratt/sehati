using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaKerukReklamasi
{
    public class KerjaKerukReklamasiAuditor: BaseEntity<long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public KerjaKerukReklamasi Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkAuditorId))]
        public SatuanKerja Auditor { get; set; }
        public string FkAuditorId { get; set; }
    }
}
