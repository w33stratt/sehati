using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Layanan.Dto
{
    public class ApproveTaskDto
    {
        public string TaskId { get; set; }
        public ApprovalStatus Status { get; set; }
        public string Note { get; set; }
        public string Passphrase { get; set; }
    }
}
