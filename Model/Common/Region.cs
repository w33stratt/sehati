using MicrovacWebCore.Helpers;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Common
{
    public class Region : BaseEntity<string>
    {
        public string Name { get; set; }
        public int Type { get; set; }
        public bool IsKelurahan { get; set; }

        [NotImported]
        [ForeignKey("FkParentId")]
        public Region Parent { get; set; }
        public string FkParentId { get; set; }
    }

}
