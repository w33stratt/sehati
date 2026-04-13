using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPembangunan
{
    public class PerpanjanganPembangunanTuksNote : BaseEntity<long>,
         ILayananNote<PerpanjanganPembangunanTuks, long, PerpanjanganPembangunanTuksStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public PerpanjanganPembangunanTuksStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPembangunanTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
