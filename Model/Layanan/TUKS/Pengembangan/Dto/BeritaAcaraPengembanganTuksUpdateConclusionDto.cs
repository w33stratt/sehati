using System.Collections.Generic;
using Model.Layanan.TUKS.Pengembangan;

namespace Model.Layanan.TUKS.Pengembangan.Dto
{
    public class BeritaAcaraPengembanganTuksUpdateConclusionDto
    {
        public List<BeritaAcaraPengembanganTuksDocument> Documents { get; set; }
        public List<string> Conclusions { get; set; } = [];
    }
}
