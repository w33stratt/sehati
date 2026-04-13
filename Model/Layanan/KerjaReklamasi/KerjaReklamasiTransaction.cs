using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaReklamasi
{
    public class KerjaReklamasiTransaction : BaseEntity<long>,
        ILayananTransaction<KerjaReklamasi, long, KerjaReklamasiStatus>
    {
        public KerjaReklamasiStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public KerjaReklamasi Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
