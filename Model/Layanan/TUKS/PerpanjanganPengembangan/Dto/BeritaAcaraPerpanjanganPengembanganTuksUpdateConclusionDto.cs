using System.Collections.Generic;

namespace Model.Layanan.TUKS.PerpanjanganPengembangan.Dto
{
    public class BeritaAcaraPerpanjanganPengembanganTuksUpdateConclusionDto
    {
        public List<BeritaAcaraPerpanjanganPengembanganTuksDocument> Documents { get; set; }
        public List<string> Conclusions { get; set; } = [];
        public string LateReason { get; set; }
    }
}
