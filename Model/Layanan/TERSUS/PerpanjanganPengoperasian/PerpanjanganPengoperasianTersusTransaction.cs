using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPengoperasian
{
    public class PerpanjanganPengoperasianTersusTransaction : BaseEntity<long>,
        ILayananTransaction<PerpanjanganPengoperasianTersus, long, PerpanjanganPengoperasianTersusStatus>
    {
        public PerpanjanganPengoperasianTersusStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPengoperasianTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
