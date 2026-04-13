using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaReklamasi
{
    public class KerjaReklamasiNote : BaseEntity<long>,
         ILayananNote<KerjaReklamasi, long, KerjaReklamasiStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public KerjaReklamasiStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public KerjaReklamasi Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
