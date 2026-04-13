using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPengembangan
{
    public class PerpanjanganPengembanganTuksTransaction : BaseEntity<long>,
        ILayananTransaction<PerpanjanganPengembanganTuks, long, PerpanjanganPengembanganTuksStatus>
    {
        public PerpanjanganPengembanganTuksStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPengembanganTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
