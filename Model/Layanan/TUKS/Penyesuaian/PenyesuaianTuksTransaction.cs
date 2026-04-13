using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Penyesuaian
{
    public class PenyesuaianTuksTransaction : BaseEntity<long>,
        ILayananTransaction<PenyesuaianTuks, long, PenyesuaianTuksStatus>
    {
        public PenyesuaianTuksStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PenyesuaianTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
