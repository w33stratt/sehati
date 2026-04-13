using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaReklamasi
{
    public class KerjaReklamasiChecklist : BaseEntity<long>, ILayananChecklist<KerjaReklamasi, long>
    {
        public string Key { get; set; }
        public bool? IsValid { get; set; }
        public string Note { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public KerjaReklamasi Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
