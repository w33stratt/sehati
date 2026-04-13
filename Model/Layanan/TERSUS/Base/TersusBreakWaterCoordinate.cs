using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Base
{
    public class TersusBreakWaterCoordinate : BaseEntity<long>, ICoordinate
    {
        public decimal LatitudeDegree { get; set; }
        public decimal LatitudeMinute { get; set; }
        public decimal LatitudeSecond { get; set; }

        public decimal LongitudeDegree { get; set; }
        public decimal LongitudeMinute { get; set; }
        public decimal LongitudeSecond { get; set; }

        public int Order { get; set; }

        [ForeignKey(nameof(FkTersusId))]
        public Tersus Tersus { get; set; }
        public long FkTersusId { get; set; }
    }
}
