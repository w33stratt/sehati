namespace Model.Report
{
	public class ReportKerukSpecificationDto
    {
        public decimal PoolDepth { get; set; } // mLws
        public decimal ChannelDepth { get; set; } // mLws
        public decimal Slope { get; set; }
        public decimal MaterialVolume { get; set; } // m3
        public decimal RemainingMaterialVolume { get; set; } // m3
    }
}
