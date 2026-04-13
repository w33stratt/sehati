using Model.Layanan.KerjaKeruk;
using System.Collections.Generic;

namespace Model.Report
{
	public class ReportKerukActivityDto
    {
        public DredgingLocationType DredgingLocationType { get; set; }
        public string Description { get; set; }

        public List<ReportKerukSpecificationDto> Specifications { get; set; }
    }
}
