using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pengembangan
{
    public class BeritaAcaraPengembanganTuksNote : BaseEntity<long>,
        ILayananNote<BeritaAcaraPengembanganTuks, long, BeritaAcaraPengembanganTuksStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public BeritaAcaraPengembanganTuksStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPengembanganTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
