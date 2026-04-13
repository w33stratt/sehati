using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaKeruk
{
    public class KerjaKerukTransaction : BaseEntity<long>,
        ILayananTransaction<KerjaKeruk, long, KerjaKerukStatus>
    {
        public KerjaKerukStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public KerjaKeruk Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
