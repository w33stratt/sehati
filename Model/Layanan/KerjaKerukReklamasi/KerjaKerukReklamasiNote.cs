using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.KerjaKerukReklamasi
{
    public class KerjaKerukReklamasiNote : BaseEntity<long>,
         ILayananNote<KerjaKerukReklamasi, long, KerjaKerukReklamasiStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public KerjaKerukReklamasiStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public KerjaKerukReklamasi Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
