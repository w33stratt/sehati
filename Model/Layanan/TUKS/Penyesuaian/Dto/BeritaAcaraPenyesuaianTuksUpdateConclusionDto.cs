using System.Collections.Generic;

namespace Model.Layanan.TUKS.Penyesuaian.Dto
{
    public class BeritaAcaraPenyesuaianTuksUpdateConclusionDto
    {
        public List<BeritaAcaraPenyesuaianTuksDocument> Documents { get; set; }
        public List<string> Conclusions { get; set; } = [];
        public string Justifications { get; set; }

    }
}
