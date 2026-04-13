using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pengoperasian
{
    public class BeritaAcaraPengoperasianTersusTransaction : BaseEntity<long>,
        ILayananTransaction<BeritaAcaraPengoperasianTersus, long, BeritaAcaraPengoperasianTersusStatus>
    {
        public BeritaAcaraPengoperasianTersusStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPengoperasianTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
