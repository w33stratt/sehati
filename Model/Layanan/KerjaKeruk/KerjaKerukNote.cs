using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaKeruk
{
    public class KerjaKerukNote : BaseEntity<long>,
         ILayananNote<KerjaKeruk, long, KerjaKerukStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public KerjaKerukStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public KerjaKeruk Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
