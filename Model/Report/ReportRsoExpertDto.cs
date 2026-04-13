using System.Collections.Generic;
using Model.Layanan.RSO;

namespace Model.Report
{
    public class ReportRsoExpertDto
    {
        public RsoExpertTypes Type { get; set; }
        public List<ReportLayananDocumentDto> Documents { get; set; } = [];
    }
}