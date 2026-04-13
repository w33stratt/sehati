using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.Salvage
{
    public class SalvageChecklist : BaseEntity<long>, ILayananChecklist<Salvage, long>
    {
        public string Key { get; set; }
        public bool? IsValid { get; set; }
        public string Note { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public Salvage Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
