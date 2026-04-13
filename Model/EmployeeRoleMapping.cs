using Model.Common;

namespace Model
{
    public class EmployeeRoleMapping : BaseEntity<long>
    {
        public string Position { get; set; }
        public string Role { get; set; }
    }
}
