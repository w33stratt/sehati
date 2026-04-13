using System.Collections.Generic;

namespace Model.Layanan.TUKS.Pengoperasian.Dto
{
    public class BeritaAcaraPengoperasianTuksUpdateConclusionDto
    {
        public List<BeritaAcaraPengoperasianTuksDocument> Documents { get; set; }
        public List<string> Conclusions { get; set; } = [];
        public string PartialReason { get; set; }
        public string CastOffTestVesselName { get; set; }
        public string CastOffTestVesselWeight { get; set; }
        public string CastOffTestVesselLength { get; set; }
        public string CastOffTestVesselDraft { get; set; }
    }
}
