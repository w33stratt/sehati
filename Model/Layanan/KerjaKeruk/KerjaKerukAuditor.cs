using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaKeruk
{
    public class KerjaKerukAuditor : BaseEntity<long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public KerjaKeruk Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkAuditorId))]
        public SatuanKerja Auditor { get; set; }
        public string FkAuditorId { get; set; }
    }
}
