using Model.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model
{
    public class LayananTransfer : BaseEntity<long>
    {
        public string Number { get; set; }
        public string FromNib { get; set; }
        public string ToNib { get; set; }
        public LayananType Type { get; set; }
    }
}
