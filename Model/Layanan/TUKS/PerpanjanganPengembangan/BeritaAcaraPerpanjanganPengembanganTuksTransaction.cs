using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPengembangan
{
    public class BeritaAcaraPerpanjanganPengembanganTuksTransaction : BaseEntity<long>,
        ILayananTransaction<BeritaAcaraPerpanjanganPengembanganTuks, long, BeritaAcaraPerpanjanganPengembanganTuksStatus>
    {
        public BeritaAcaraPerpanjanganPengembanganTuksStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPerpanjanganPengembanganTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
