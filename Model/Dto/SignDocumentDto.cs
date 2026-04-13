using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Dto
{
    public class SignDocumentDto
    {
        public long Id { get; set; }
        public string TaskId { get; set; }
        public string Passphrase { get; set; }
    }
}
