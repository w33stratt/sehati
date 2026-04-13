using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPengoperasian
{
    public class BeritaAcaraPerpanjanganPengoperasianTersusTransaction : BaseEntity<long>,
        ILayananTransaction<BeritaAcaraPerpanjanganPengoperasianTersus, long, BeritaAcaraPerpanjanganPengoperasianTersusStatus>
    {
        public BeritaAcaraPerpanjanganPengoperasianTersusStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPerpanjanganPengoperasianTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
