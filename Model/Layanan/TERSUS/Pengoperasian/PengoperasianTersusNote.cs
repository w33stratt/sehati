using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pengoperasian
{
    public class PengoperasianTersusNote : BaseEntity<long>,
         ILayananNote<PengoperasianTersus, long, PengoperasianTersusStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public PengoperasianTersusStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PengoperasianTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
