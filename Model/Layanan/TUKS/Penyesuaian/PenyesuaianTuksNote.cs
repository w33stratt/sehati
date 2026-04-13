using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Penyesuaian
{
    public class PenyesuaianTuksNote : BaseEntity<long>,
         ILayananNote<PenyesuaianTuks, long, PenyesuaianTuksStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public PenyesuaianTuksStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PenyesuaianTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
