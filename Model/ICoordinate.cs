using Microsoft.EntityFrameworkCore;

namespace Model
{
	public interface ICoordinate
	{        
		public decimal LatitudeDegree { get; set; }
		public decimal LatitudeMinute { get; set; }
		public decimal LatitudeSecond { get; set; }

		public decimal LongitudeDegree { get; set; }
		public decimal LongitudeMinute { get; set; }
		public decimal LongitudeSecond { get; set; }

        public int Order { get; set; }
	}
}
