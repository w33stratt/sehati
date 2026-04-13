using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pembangunan
{
    public class BeritaAcaraPembangunanTuksTransaction : BaseEntity<long>,
        ILayananTransaction<BeritaAcaraPembangunanTuks, long, BeritaAcaraPembangunanTuksStatus>
    {
        public BeritaAcaraPembangunanTuksStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPembangunanTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
