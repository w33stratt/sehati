using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPengoperasian
{
    public class BeritaAcaraPerpanjanganPengoperasianTuksNote : BaseEntity<long>,
                 ILayananNote<BeritaAcaraPerpanjanganPengoperasianTuks, long, BeritaAcaraPerpanjanganPengoperasianTuksStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public BeritaAcaraPerpanjanganPengoperasianTuksStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPerpanjanganPengoperasianTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
