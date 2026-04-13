using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pengembangan
{
    public class PengembanganTersusNote : BaseEntity<long>,
         ILayananNote<PengembanganTersus, long, PengembanganTersusStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public PengembanganTersusStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PengembanganTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
