using Model.Layanan.Dto;
using Model.Layanan.TUKS.Pembangunan;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Layanan.TUKS.Pembangunan.Dto
{
    public class PembangunanTuksUpdateChecklistDto
    {
        public List<PembangunanTuksChecklist> Checklists { get; set; }
        public int? PermitExpiredMonths { get; set; }
    }
}
