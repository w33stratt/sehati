using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pengembangan
{
    public class BeritaAcaraPengembanganTersusNote : BaseEntity<long>,
        ILayananNote<BeritaAcaraPengembanganTersus, long, BeritaAcaraPengembanganTersusStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public BeritaAcaraPengembanganTersusStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPengembanganTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
