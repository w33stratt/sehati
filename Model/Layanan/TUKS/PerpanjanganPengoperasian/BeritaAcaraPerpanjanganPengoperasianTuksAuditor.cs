using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPengoperasian
{
    public class BeritaAcaraPerpanjanganPengoperasianTuksAuditor : BaseEntity<long>
    {
        [ForeignKey(nameof(FkBeritaAcaraId))]
        public BeritaAcaraPerpanjanganPengoperasianTuks BeritaAcara { get; set; }
        public long FkBeritaAcaraId { get; set; }

        [ForeignKey(nameof(FkEmployeeId))]
        public Employee Employee { get; set; }
        public string FkEmployeeId { get; set; }

        public bool IsPortAuthority { get; set; }
    }
}
