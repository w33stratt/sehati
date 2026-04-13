using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pembangunan
{
    public class PembangunanTersusTransaction : BaseEntity<long>,
        ILayananTransaction<PembangunanTersus, long, PembangunanTersusStatus>
    {
        public PembangunanTersusStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PembangunanTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
