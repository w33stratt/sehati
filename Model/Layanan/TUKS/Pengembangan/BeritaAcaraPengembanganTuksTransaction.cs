using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pengembangan
{
    public class BeritaAcaraPengembanganTuksTransaction : BaseEntity<long>,
        ILayananTransaction<BeritaAcaraPengembanganTuks, long, BeritaAcaraPengembanganTuksStatus>
    {
        public BeritaAcaraPengembanganTuksStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPengembanganTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
