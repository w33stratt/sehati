using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Penyesuaian
{
    public class BeritaAcaraPenyesuaianTuksTransaction : BaseEntity<long>,
        ILayananTransaction<BeritaAcaraPenyesuaianTuks, long, BeritaAcaraPenyesuaianTuksStatus>
    {
        public BeritaAcaraPenyesuaianTuksStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPenyesuaianTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
