using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPembangunan
{
    public class PerpanjanganPembangunanTersusNote : BaseEntity<long>,
         ILayananNote<PerpanjanganPembangunanTersus, long, PerpanjanganPembangunanTersusStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public PerpanjanganPembangunanTersusStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPembangunanTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
