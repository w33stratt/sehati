using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaKeruk
{
    public class KerjaKerukSpecification : BaseEntity<long>
    {
        public decimal PoolDepth { get; set; } // mLws
        public decimal ChannelDepth { get; set; } // mLws
        public decimal Slope { get; set; }
        public decimal MaterialVolume { get; set; } // m3
        public decimal? RemainingMaterialVolume { get; set; } // m3

        [ForeignKey(nameof(FkEntityId))]
        public KerjaKerukActivity Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
