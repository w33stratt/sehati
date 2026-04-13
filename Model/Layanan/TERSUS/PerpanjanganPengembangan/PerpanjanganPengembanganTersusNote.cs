using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPengembangan
{
    public class PerpanjanganPengembanganTersusNote : BaseEntity<long>,
         ILayananNote<PerpanjanganPengembanganTersus, long, PerpanjanganPengembanganTersusStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public PerpanjanganPengembanganTersusStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPengembanganTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
