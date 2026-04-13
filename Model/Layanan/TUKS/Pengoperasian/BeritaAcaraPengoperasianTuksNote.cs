using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pengoperasian
{
    public class BeritaAcaraPengoperasianTuksNote : BaseEntity<long>,
                 ILayananNote<BeritaAcaraPengoperasianTuks, long, BeritaAcaraPengoperasianTuksStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public BeritaAcaraPengoperasianTuksStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPengoperasianTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
