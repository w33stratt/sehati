using Model.Layanan.Dto;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Layanan.Siukak.Dto
{
    public class SiukakUpdateConclusionDto
    {
        public SiukakDocument[] Documents { get; set; }
        public List<string> Conclusions { get; set; } = [];
        public bool IsNc { get; set; }
    }
}
