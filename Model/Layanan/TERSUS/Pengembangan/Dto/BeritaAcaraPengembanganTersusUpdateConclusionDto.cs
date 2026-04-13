using System.Collections.Generic;
using Model.Layanan.TERSUS.Pengembangan;

namespace Model.Layanan.TERSUS.Pengembangan.Dto
{
    public class BeritaAcaraPengembanganTersusUpdateConclusionDto
    {
        public List<BeritaAcaraPengembanganTersusDocument> Documents { get; set; }
        public List<string> Conclusions { get; set; } = [];
    }
}
