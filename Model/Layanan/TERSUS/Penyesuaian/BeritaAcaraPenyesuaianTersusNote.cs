using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Penyesuaian
{
    public class BeritaAcaraPenyesuaianTersusNote : BaseEntity<long>,
         ILayananNote<BeritaAcaraPenyesuaianTersus, long, BeritaAcaraPenyesuaianTersusStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public BeritaAcaraPenyesuaianTersusStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPenyesuaianTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
