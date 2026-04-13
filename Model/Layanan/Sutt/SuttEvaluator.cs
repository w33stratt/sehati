using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.Sutt
{
    public class SuttEvaluator : BaseEntity<long>, ILayananEvaluator<Sutt, long>
    {
        public bool IsLeader { get; set; }
        public bool IsDone { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public Sutt Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkEvaluatorId))]
        public SehatiUser Evaluator { get; set; }
        public string FkEvaluatorId { get; set; }
    }
}
