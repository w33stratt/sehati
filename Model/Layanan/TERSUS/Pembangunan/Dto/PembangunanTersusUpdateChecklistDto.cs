using Model.Layanan.Dto;
using Model.Layanan.TERSUS.Pembangunan;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Layanan.TERSUS.Pembangunan.Dto
{
    public class PembangunanTersusUpdateChecklistDto
    {
        public List<PembangunanTersusChecklist> Checklists { get; set; }
        public int? PermitExpiredMonths { get; set; }
    }
}
