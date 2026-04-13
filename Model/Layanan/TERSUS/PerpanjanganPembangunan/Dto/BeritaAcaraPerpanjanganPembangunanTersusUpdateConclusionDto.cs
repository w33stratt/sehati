using System.Collections.Generic;

namespace Model.Layanan.TERSUS.PerpanjanganPembangunan.Dto
{
    public class BeritaAcaraPerpanjanganPembangunanTersusUpdateConclusionDto
    {
        public List<BeritaAcaraPerpanjanganPembangunanTersusDocument> Documents { get; set; }
        public List<string> Conclusions { get; set; } = [];
        public string LateReason { get; set; }

    }
}
