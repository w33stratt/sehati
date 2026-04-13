using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Penyesuaian
{
    public class PenyesuaianTersusNote : BaseEntity<long>,
         ILayananNote<PenyesuaianTersus, long, PenyesuaianTersusStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public PenyesuaianTersusStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PenyesuaianTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
