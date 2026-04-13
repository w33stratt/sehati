using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPengoperasian
{
    public class PerpanjanganPengoperasianTuksNote : BaseEntity<long>,
         ILayananNote<PerpanjanganPengoperasianTuks, long, PerpanjanganPengoperasianTuksStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public PerpanjanganPengoperasianTuksStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPengoperasianTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
