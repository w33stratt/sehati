using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pengoperasian
{
    public class BeritaAcaraPengoperasianTersusNote : BaseEntity<long>,
                 ILayananNote<BeritaAcaraPengoperasianTersus, long, BeritaAcaraPengoperasianTersusStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public BeritaAcaraPengoperasianTersusStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPengoperasianTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
