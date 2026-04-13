using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Penyesuaian
{
    public class BeritaAcaraPenyesuaianTuksNote : BaseEntity<long>,
         ILayananNote<BeritaAcaraPenyesuaianTuks, long, BeritaAcaraPenyesuaianTuksStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public BeritaAcaraPenyesuaianTuksStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPenyesuaianTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
