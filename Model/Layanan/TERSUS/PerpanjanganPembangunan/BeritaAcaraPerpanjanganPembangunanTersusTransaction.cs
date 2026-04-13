using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPembangunan
{
    public class BeritaAcaraPerpanjanganPembangunanTersusTransaction : BaseEntity<long>,
        ILayananTransaction<BeritaAcaraPerpanjanganPembangunanTersus, long, BeritaAcaraPerpanjanganPembangunanTersusStatus>
    {
        public BeritaAcaraPerpanjanganPembangunanTersusStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPerpanjanganPembangunanTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
