using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Penyesuaian
{
    public class BeritaAcaraPenyesuaianTersusTransaction : BaseEntity<long>,
        ILayananTransaction<BeritaAcaraPenyesuaianTersus, long, BeritaAcaraPenyesuaianTersusStatus>
    {
        public BeritaAcaraPenyesuaianTersusStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPenyesuaianTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
