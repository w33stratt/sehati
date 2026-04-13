using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPembangunan
{
    public class BeritaAcaraPerpanjanganPembangunanTuksNote : BaseEntity<long>,
                 ILayananNote<BeritaAcaraPerpanjanganPembangunanTuks, long, BeritaAcaraPerpanjanganPembangunanTuksStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public BeritaAcaraPerpanjanganPembangunanTuksStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPerpanjanganPembangunanTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
