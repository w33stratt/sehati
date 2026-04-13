using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Penyesuaian
{
    public class PenyesuaianTersusChecklist : BaseEntity<long>, ILayananChecklist<PenyesuaianTersus, long>
    {
        public string Key { get; set; }
        public bool? IsValid { get; set; }
        public string Note { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PenyesuaianTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
