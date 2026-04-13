using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pengoperasian
{
    public class PengoperasianTuksNote : BaseEntity<long>,
         ILayananNote<PengoperasianTuks, long, PengoperasianTuksStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public PengoperasianTuksStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PengoperasianTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
