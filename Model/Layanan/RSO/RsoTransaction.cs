using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.RSO
{
    public class RsoTransaction : BaseEntity<long>,
        ILayananTransaction<Rso, long, RsoStatus>
    {
        public RsoStatus Status { get; set; }
        public long ProcessInstanceKey { get; set; }
        public long ProcessInstanceVersion { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public Rso Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
