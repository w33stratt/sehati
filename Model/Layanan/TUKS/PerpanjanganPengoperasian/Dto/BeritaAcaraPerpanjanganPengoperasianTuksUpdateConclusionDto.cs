using System.Collections.Generic;

namespace Model.Layanan.TUKS.PerpanjanganPengoperasian.Dto
{
    public class BeritaAcaraPerpanjanganPengoperasianTuksUpdateConclusionDto
    {
        public List<BeritaAcaraPerpanjanganPengoperasianTuksDocument> Documents { get; set; }
        public List<string> Conclusions { get; set; } = [];
    }
}
