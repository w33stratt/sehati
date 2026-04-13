using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaKeruk
{
    public class KerjaKerukEvaluator : BaseEntity<long>, ILayananEvaluator<KerjaKeruk, long>
    {
        public bool IsLeader { get; set; }
        public bool IsDone { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public KerjaKeruk Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkEvaluatorId))]
        public SehatiUser Evaluator { get; set; }
        public string FkEvaluatorId { get; set; }
    }
}
