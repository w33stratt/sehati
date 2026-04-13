using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pembangunan
{
    public class BeritaAcaraPembangunanTersusTransaction : BaseEntity<long>,
        ILayananTransaction<BeritaAcaraPembangunanTersus, long, BeritaAcaraPembangunanTersusStatus>
    {
        public BeritaAcaraPembangunanTersusStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPembangunanTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
