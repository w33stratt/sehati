using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaReklamasi
{
    public class KerjaReklamasiSpecification : BaseEntity<long>
    {
        public decimal PoolDepth { get; set; } // mLws
        public decimal ChannelDepth { get; set; } // mLws
        public decimal Slope { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public KerjaReklamasiActivity Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
