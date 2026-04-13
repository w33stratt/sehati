using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.Salvage
{
    public class SalvageNote : BaseEntity<long>,
         ILayananNote<Salvage, long, SalvageStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public SalvageStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public Salvage Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
