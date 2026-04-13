using System;

namespace Model.Layanan.RSO.Dto
{
    public class RsoAssignAuditDateDto
    {
        public RsoDocument Document { get; set; }
        public DateTime Date { get; set; }
        public string AuditType { get; set; }
        public string Location { get; set; }
    }
}
