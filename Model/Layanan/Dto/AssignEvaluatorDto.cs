using System.Collections.Generic;

namespace Model.Layanan.Dto
{
    public class AssignEvaluatorDto
    {
        public string LeaderEmployeeUserId { get; set; }
        public List<string> EmployeeUserIds { get; set; } = [];
    }
}
