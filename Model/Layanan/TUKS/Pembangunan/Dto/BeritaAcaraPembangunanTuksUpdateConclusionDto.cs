using Model.Layanan.Dto;
using Model.Layanan.TUKS.Pembangunan;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Layanan.TUKS.Pembangunan.Dto
{
    public class BeritaAcaraPembangunanTuksUpdateConclusionDto
    {
        public List<BeritaAcaraPembangunanTuksDocument> Documents { get; set; }
        public List<string> Conclusions { get; set; } = [];
    }
}
