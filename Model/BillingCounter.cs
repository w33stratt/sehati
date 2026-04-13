using Model.Common;
using System.ComponentModel.DataAnnotations;

namespace Model
{
	public class BillingCounter : BaseEntity<long>
	{
		public string SatuanKerjaCode { get; set; }
		public string Format { get; set; }
		public int Year { get; set; }

		[ConcurrencyCheck]
		public long Counter { get; set; }
	}
}
