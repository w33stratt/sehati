using System.Collections.Generic;

namespace Model.Layanan.TERSUS.PerpanjanganPengoperasian.Dto
{
    public class BeritaAcaraPerpanjanganPengoperasianTersusUpdateConclusionDto
    {
        public List<BeritaAcaraPerpanjanganPengoperasianTersusDocument> Documents { get; set; }
        public List<string> Conclusions { get; set; } = [];
    }
}
