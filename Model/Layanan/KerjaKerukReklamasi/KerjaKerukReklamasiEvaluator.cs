using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.KerjaKerukReklamasi
{
    public class KerjaKerukReklamasiEvaluator : BaseEntity<long>, ILayananEvaluator<KerjaKerukReklamasi, long>
    {
        public bool IsLeader { get; set; }
        public bool IsDone { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public KerjaKerukReklamasi Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkEvaluatorId))]
        public SehatiUser Evaluator { get; set; }
        public string FkEvaluatorId { get; set; }
    }
}
