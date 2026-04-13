using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pengoperasian
{
    public class PengoperasianTuksTransaction : BaseEntity<long>,
        ILayananTransaction<PengoperasianTuks, long, PengoperasianTuksStatus>
    {
        public PengoperasianTuksStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PengoperasianTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
