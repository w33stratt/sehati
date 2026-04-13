using Model.Common;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model
{
    public class DockCoordinate : BaseEntity<long>, ICoordinate
    {
		public decimal LatitudeDegree { get; set; }
		public decimal LatitudeMinute { get; set; }
		public decimal LatitudeSecond { get; set; }

		public decimal LongitudeDegree { get; set; }
		public decimal LongitudeMinute { get; set; }
		public decimal LongitudeSecond { get; set; }

        public int Order { get; set; }

        [ForeignKey(nameof(FkDockId))]
        public Dock Dock { get; set; }
        public long FkDockId { get; set; }
    }
}
