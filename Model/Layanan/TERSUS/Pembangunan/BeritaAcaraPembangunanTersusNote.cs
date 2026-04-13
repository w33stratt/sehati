using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pembangunan
{
    public class BeritaAcaraPembangunanTersusNote : BaseEntity<long>,
         ILayananNote<BeritaAcaraPembangunanTersus, long, BeritaAcaraPembangunanTersusStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public BeritaAcaraPembangunanTersusStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPembangunanTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
