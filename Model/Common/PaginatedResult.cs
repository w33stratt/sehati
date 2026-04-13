using MicrovacWebCore;
using MicrovacWebCore.Helpers;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Common
{
    public class PaginatedResult<T> : IModel
    {
        [NotImported]
        public IList<T> Entities { get; set; }
        public long Count { get; set; }
    }
}
