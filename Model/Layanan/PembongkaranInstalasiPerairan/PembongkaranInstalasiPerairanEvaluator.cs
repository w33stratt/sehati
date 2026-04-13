using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.PembongkaranInstalasiPerairan
{
    public class PembongkaranInstalasiPerairanEvaluator : BaseEntity<long>, ILayananEvaluator<PembongkaranInstalasiPerairan, long>
    {
        public bool IsLeader { get; set; }
        public bool IsDone { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PembongkaranInstalasiPerairan Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkEvaluatorId))]
        public SehatiUser Evaluator { get; set; }
        public string FkEvaluatorId { get; set; }
    }
}
