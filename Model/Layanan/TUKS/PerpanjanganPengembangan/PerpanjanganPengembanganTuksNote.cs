using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPengembangan
{
    public class PerpanjanganPengembanganTuksNote : BaseEntity<long>,
         ILayananNote<PerpanjanganPengembanganTuks, long, PerpanjanganPengembanganTuksStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public PerpanjanganPengembanganTuksStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPengembanganTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
