namespace Model.Report
{
    public class ReportReceiptDto
    {
        public string Number { get; set; }
        public LayananType LayananType { get; set; }
        public LayananType? SubLayananType { get; set; } // OPTIONAL
        public SimponiBilling Billing { get; set; }
        public Payment Payment { get; set; }
        public Company Company { get; set; }
        public Employee Treasurer { get; set; }
        public string BusinessSubject { get; set; }
        public string BusinessSubjectNpwp { get; set; }

    }
}
