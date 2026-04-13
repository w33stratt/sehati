using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pengembangan
{
    public class PengembanganTuksTransaction : BaseEntity<long>,
        ILayananTransaction<PengembanganTuks, long, PengembanganTuksStatus>
    {
        public PengembanganTuksStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PengembanganTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
