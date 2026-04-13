using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pengembangan
{
    public class BeritaAcaraPengembanganTersusTransaction : BaseEntity<long>,
        ILayananTransaction<BeritaAcaraPengembanganTersus, long, BeritaAcaraPengembanganTersusStatus>
    {
        public BeritaAcaraPengembanganTersusStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPengembanganTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
