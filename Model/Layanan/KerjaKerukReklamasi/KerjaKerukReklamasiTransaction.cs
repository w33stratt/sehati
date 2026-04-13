using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.KerjaKerukReklamasi
{
    public class KerjaKerukReklamasiTransaction : BaseEntity<long>,
        ILayananTransaction<KerjaKerukReklamasi, long, KerjaKerukReklamasiStatus>
    {
        public KerjaKerukReklamasiStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public KerjaKerukReklamasi Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
