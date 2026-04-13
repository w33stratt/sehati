using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pembangunan
{
    public class PembangunanTuksNote : BaseEntity<long>,
         ILayananNote<PembangunanTuks, long, PembangunanTuksStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public PembangunanTuksStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PembangunanTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
