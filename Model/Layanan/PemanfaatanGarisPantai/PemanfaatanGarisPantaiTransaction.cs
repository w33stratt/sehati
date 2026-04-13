using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.PemanfaatanGarisPantai
{
    public class PemanfaatanGarisPantaiTransaction : BaseEntity<long>,
        ILayananTransaction<PemanfaatanGarisPantai, long, PemanfaatanGarisPantaiStatus>
    {
        public PemanfaatanGarisPantaiStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PemanfaatanGarisPantai Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
