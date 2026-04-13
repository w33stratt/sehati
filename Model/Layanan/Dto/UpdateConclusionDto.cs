using System.Collections.Generic;

namespace Model.Layanan.Dto
{
	public class UpdateConclusionDto
    {
        public LayananDocumentDto Document { get; set; }
        public List<string> Conclusions { get; set; } = [];
    }
}
