using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPengoperasian
{
    public class BeritaAcaraPerpanjanganPengoperasianTuksTransaction : BaseEntity<long>,
        ILayananTransaction<BeritaAcaraPerpanjanganPengoperasianTuks, long, BeritaAcaraPerpanjanganPengoperasianTuksStatus>
    {
        public BeritaAcaraPerpanjanganPengoperasianTuksStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPerpanjanganPengoperasianTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
