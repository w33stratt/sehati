using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.Salvage
{
    public class SalvageAuditor : BaseEntity<long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public Salvage Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkAuditorId))]
        public SatuanKerja Auditor { get; set; }
        public string FkAuditorId { get; set; }
    }
}
