using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pembangunan
{
    public class PembangunanTersusNote : BaseEntity<long>,
         ILayananNote<PembangunanTersus, long, PembangunanTersusStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public PembangunanTersusStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PembangunanTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
