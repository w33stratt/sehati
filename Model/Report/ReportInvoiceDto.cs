using System.Collections.Generic;

namespace Model.Report
{
    public class ReportInvoiceDto
    {
        public string PermitNumber { get; set; }
        public LayananType LayananType { get; set; }
        public Company Company { get; set; }
        public Payment Payment { get; set; }
        public SimponiBilling Billing { get; set; }
        public SatuanKerja SatuanKerja { get; set; }
        public Employee Officer { get; set; }
        public Employee Treasurer { get; set; }
        public string CheckBillingUrl { get; set; }
        public string Notes { get; set; }
        public string BusinessSubject { get; set; }
        public string BusinessSubjectNpwp { get; set; }
    }
}
