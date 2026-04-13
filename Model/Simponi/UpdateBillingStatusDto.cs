using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Simponi
{
    public class UpdateBillingStatusDto
    {
        public long Id { get; set; }
        public LayananType LayananType { get; set; }
        public LayananTariffType? LayananTariffType { get; set; }        
        public KemenhubSimponiBillingStatusResponseDto Response { get; set; }
    }
}
