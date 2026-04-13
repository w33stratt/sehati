using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPengembangan
{
    public class BeritaAcaraPerpanjanganPengembanganTersusNote : BaseEntity<long>,
                 ILayananNote<BeritaAcaraPerpanjanganPengembanganTersus, long, BeritaAcaraPerpanjanganPengembanganTersusStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public BeritaAcaraPerpanjanganPengembanganTersusStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPerpanjanganPengembanganTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
