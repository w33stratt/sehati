using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pengoperasian
{
    public class PengoperasianTersusChecklist : BaseEntity<long>, ILayananChecklist<PengoperasianTersus, long>
    {
        public string Key { get; set; }
        public bool? IsValid { get; set; }
        public string Note { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PengoperasianTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
