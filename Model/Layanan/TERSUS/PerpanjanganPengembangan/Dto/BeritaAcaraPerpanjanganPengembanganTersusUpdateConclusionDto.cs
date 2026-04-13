using System.Collections.Generic;

namespace Model.Layanan.TERSUS.PerpanjanganPengembangan.Dto
{
    public class BeritaAcaraPerpanjanganPengembanganTersusUpdateConclusionDto
    {
        public List<BeritaAcaraPerpanjanganPengembanganTersusDocument> Documents { get; set; }
        public List<string> Conclusions { get; set; } = [];
        public string LateReason { get; set; }
    }
}
