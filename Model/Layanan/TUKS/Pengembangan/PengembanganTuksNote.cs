using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pengembangan
{
    public class PengembanganTuksNote : BaseEntity<long>,
         ILayananNote<PengembanganTuks, long, PengembanganTuksStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public PengembanganTuksStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PengembanganTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
