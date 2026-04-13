using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pembangunan
{
    public class BeritaAcaraPembangunanTuksNote : BaseEntity<long>,
         ILayananNote<BeritaAcaraPembangunanTuks, long, BeritaAcaraPembangunanTuksStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public BeritaAcaraPembangunanTuksStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPembangunanTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
