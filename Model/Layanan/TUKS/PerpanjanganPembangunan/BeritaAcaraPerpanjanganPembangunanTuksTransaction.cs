using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPembangunan
{
    public class BeritaAcaraPerpanjanganPembangunanTuksTransaction : BaseEntity<long>,
        ILayananTransaction<BeritaAcaraPerpanjanganPembangunanTuks, long, BeritaAcaraPerpanjanganPembangunanTuksStatus>
    {
        public BeritaAcaraPerpanjanganPembangunanTuksStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPerpanjanganPembangunanTuks Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
