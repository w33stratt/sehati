using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPembangunan
{
    public class PerpanjanganPembangunanTersusTransaction : BaseEntity<long>,
        ILayananTransaction<PerpanjanganPembangunanTersus, long, PerpanjanganPembangunanTersusStatus>
    {
        public PerpanjanganPembangunanTersusStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPembangunanTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
