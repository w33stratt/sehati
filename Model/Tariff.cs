using MicrovacWebCore.Helpers;
using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model
{
	public class Tariff : BaseEntity<long>
	{
		public string Path { get; set; }
		public string Description { get; set; }
		public string FullDescription { get; set; }
		public string Code { get; set; }		
		public string EchelonCode { get; set; }
		public string SatkerCode { get; set; }
		public string PpCode { get; set; }
		public string PnbpType { get; set; }
		public string MpnCode { get; set; }
		public string CurrencyCode { get; set; }
		public string AccountCode { get; set; }
		public string AccountName { get; set; }
		public string Unit { get; set; }
		public decimal? Nominal { get; set; }
		public decimal? Percentage { get; set; }
		public bool IsActive { get; set; }

		[NotImported]
		[ForeignKey(nameof(FkParentId))]
		public Tariff Parent { get; set; }
		public long? FkParentId { get; set; }
	}
}
