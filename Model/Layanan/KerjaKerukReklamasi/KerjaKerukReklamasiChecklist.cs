using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.KerjaKerukReklamasi
{
    public class KerjaKerukReklamasiChecklist : BaseEntity<long>, ILayananChecklist<KerjaKerukReklamasi, long>
    {
        public string Key { get; set; }
        public bool? IsValid { get; set; }
        public string Note { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public KerjaKerukReklamasi Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
