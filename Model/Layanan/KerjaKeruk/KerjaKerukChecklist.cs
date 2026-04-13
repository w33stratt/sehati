using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaKeruk
{
    public class KerjaKerukChecklist : BaseEntity<long>, ILayananChecklist<KerjaKeruk, long>
    {
        public string Key { get; set; }
        public bool? IsValid { get; set; }
        public string Note { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public KerjaKeruk Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
