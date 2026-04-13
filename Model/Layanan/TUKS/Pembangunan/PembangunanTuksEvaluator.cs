using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pembangunan
{
    public class PembangunanTuksEvaluator : BaseEntity<long>, ILayananEvaluator<PembangunanTuks, long>
    {
        public bool IsLeader { get; set; }
        public bool IsDone { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PembangunanTuks Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkEvaluatorId))]
        public SehatiUser Evaluator { get; set; }
        public string FkEvaluatorId { get; set; }
    }
}
