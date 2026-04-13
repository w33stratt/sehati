using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPengembangan
{
    public class BeritaAcaraPerpanjanganPengembanganTuksNote : BaseEntity<long>,
                 ILayananNote<BeritaAcaraPerpanjanganPengembanganTuks, long, BeritaAcaraPerpanjanganPengembanganTuksStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public BeritaAcaraPerpanjanganPengembanganTuksStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPerpanjanganPengembanganTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
