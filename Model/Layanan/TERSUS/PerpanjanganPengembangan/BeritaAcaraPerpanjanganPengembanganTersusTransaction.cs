using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPengembangan
{
    public class BeritaAcaraPerpanjanganPengembanganTersusTransaction : BaseEntity<long>,
        ILayananTransaction<BeritaAcaraPerpanjanganPengembanganTersus, long, BeritaAcaraPerpanjanganPengembanganTersusStatus>
    {
        public BeritaAcaraPerpanjanganPengembanganTersusStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPerpanjanganPengembanganTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
