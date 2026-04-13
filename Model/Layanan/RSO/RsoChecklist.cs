using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.RSO
{
	public class RsoChecklist : BaseEntity<long>, ILayananChecklist<Rso, long>
	{
		public string Key { get; set; }
		public bool? IsValid { get; set; }
		public string Note { get; set; }

		[ForeignKey(nameof(FkEntityId))]
		public Rso Entity { get; set; }
		public long FkEntityId { get; set; }
	}
}
