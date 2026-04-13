using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model
{
	public class LayananTariff : BaseEntity<long>
	{
		public LayananType Type { get; set; }
        public LayananTariffType? TariffType { get; set; }
		public int Order { get; set; }

		[ForeignKey(nameof(FkTariffId))]
		public Tariff Tariff { get; set; }
		public long FkTariffId { get; set; }
	}
}
