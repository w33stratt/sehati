using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPengoperasian
{
    public class BeritaAcaraPerpanjanganPengoperasianTersusAuditor : BaseEntity<long>
    {
        [ForeignKey(nameof(FkBeritaAcaraId))]
        public BeritaAcaraPerpanjanganPengoperasianTersus BeritaAcara { get; set; }
        public long FkBeritaAcaraId { get; set; }

        [ForeignKey(nameof(FkEmployeeId))]
        public Employee Employee { get; set; }
        public string FkEmployeeId { get; set; }

        public bool IsPortAuthority { get; set; }
    }
}
