using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPengoperasian
{
    public class PerpanjanganPengoperasianTersusEvaluator : BaseEntity<long>, ILayananEvaluator<PerpanjanganPengoperasianTersus, long>
    {
        public bool IsLeader { get; set; }
        public bool IsDone { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PerpanjanganPengoperasianTersus Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkEvaluatorId))]
        public SehatiUser Evaluator { get; set; }
        public string FkEvaluatorId { get; set; }
    }
}
