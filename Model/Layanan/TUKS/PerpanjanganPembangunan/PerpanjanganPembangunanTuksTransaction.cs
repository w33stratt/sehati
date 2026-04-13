using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPembangunan
{
    public class PerpanjanganPembangunanTuksTransaction : BaseEntity<long>,
        ILayananTransaction<PerpanjanganPembangunanTuks, long, PerpanjanganPembangunanTuksStatus>
    {
        public PerpanjanganPembangunanTuksStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPembangunanTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
