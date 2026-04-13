using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pengoperasian
{
    public class BeritaAcaraPengoperasianTuksTransaction : BaseEntity<long>,
        ILayananTransaction<BeritaAcaraPengoperasianTuks, long, BeritaAcaraPengoperasianTuksStatus>
    {
        public BeritaAcaraPengoperasianTuksStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPengoperasianTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
