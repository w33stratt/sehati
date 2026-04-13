using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaKeruk
{
    public class KerjaKerukAreaCoordinate : BaseEntity<long>, ICoordinate
    {
        public decimal LatitudeDegree { get; set; }
        public decimal LatitudeMinute { get; set; }
        public decimal LatitudeSecond { get; set; }

        public decimal LongitudeDegree { get; set; }
        public decimal LongitudeMinute { get; set; }
        public decimal LongitudeSecond { get; set; }

        public int Order { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public KerjaKerukArea Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
