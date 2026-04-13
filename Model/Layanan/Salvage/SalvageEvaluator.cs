using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.Salvage
{
    public class SalvageEvaluator : BaseEntity<long>, ILayananEvaluator<Salvage, long>
    {
        public bool IsLeader { get; set; }
        public bool IsDone { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public Salvage Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkEvaluatorId))]
        public SehatiUser Evaluator { get; set; }
        public string FkEvaluatorId { get; set; }
    }
}
