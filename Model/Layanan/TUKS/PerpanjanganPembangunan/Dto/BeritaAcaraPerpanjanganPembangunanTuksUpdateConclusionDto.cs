using System.Collections.Generic;

namespace Model.Layanan.TUKS.PerpanjanganPembangunan.Dto
{
    public class BeritaAcaraPerpanjanganPembangunanTuksUpdateConclusionDto
    {
        public List<BeritaAcaraPerpanjanganPembangunanTuksDocument> Documents { get; set; }
        public List<string> Conclusions { get; set; } = [];
        public string LateReason { get; set; }
    }
}
