namespace Model.Job
{
	public class CheckBillingStatusJobDto
	{
        public long Id { get; set; }
        public LayananType LayananType { get; set; }
        public LayananTariffType? LayananTariffType { get; set; }
		public string SimponiBillingCode { get; set; }
	}
}
