using System.Collections.Generic;

namespace Model.Layanan.TERSUS.Penyesuaian.Dto
{
    public class BeritaAcaraPenyesuaianTersusUpdateConclusionDto
    {
        public List<BeritaAcaraPenyesuaianTersusDocument> Documents { get; set; }
        public List<string> Conclusions { get; set; } = [];
        public string Justifications { get; set; }

    }
}
