using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pengembangan
{
    public class PengembanganTersusTransaction : BaseEntity<long>,
        ILayananTransaction<PengembanganTersus, long, PengembanganTersusStatus>
    {
        public PengembanganTersusStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PengembanganTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
