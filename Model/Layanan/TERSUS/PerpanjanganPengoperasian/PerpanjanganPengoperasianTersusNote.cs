using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPengoperasian
{
    public class PerpanjanganPengoperasianTersusNote : BaseEntity<long>,
         ILayananNote<PerpanjanganPengoperasianTersus, long, PerpanjanganPengoperasianTersusStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public PerpanjanganPengoperasianTersusStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPengoperasianTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
