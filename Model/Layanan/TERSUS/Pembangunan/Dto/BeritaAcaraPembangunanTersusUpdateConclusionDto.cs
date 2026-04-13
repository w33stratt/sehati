using Model.Layanan.Dto;
using Model.Layanan.TERSUS.Pembangunan;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Layanan.TERSUS.Pembangunan.Dto
{
    public class BeritaAcaraPembangunanTersusUpdateConclusionDto
    {
        public List<BeritaAcaraPembangunanTersusDocument> Documents { get; set; }
        public List<string> Conclusions { get; set; } = [];
    }
}
