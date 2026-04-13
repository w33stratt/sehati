using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pengembangan
{
    public class PengembanganTersusEvaluator : BaseEntity<long>, ILayananEvaluator<PengembanganTersus, long>
    {
        public bool IsLeader { get; set; }
        public bool IsDone { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PengembanganTersus Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkEvaluatorId))]
        public SehatiUser Evaluator { get; set; }
        public string FkEvaluatorId { get; set; }
    }
}
