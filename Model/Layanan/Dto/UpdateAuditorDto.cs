using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Layanan.Dto
{
    public class UpdateAuditorDto
    {
        public LayananDocumentDto Document { get; set; }
        public List<string> EmployeeIds { get; set; } = [];
    }
}
