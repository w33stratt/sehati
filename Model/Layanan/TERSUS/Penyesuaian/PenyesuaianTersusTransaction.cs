using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Penyesuaian
{
    public class PenyesuaianTersusTransaction : BaseEntity<long>,
        ILayananTransaction<PenyesuaianTersus, long, PenyesuaianTersusStatus>
    {
        public PenyesuaianTersusStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PenyesuaianTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
