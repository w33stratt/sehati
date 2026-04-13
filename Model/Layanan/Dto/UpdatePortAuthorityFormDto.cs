using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Layanan.Dto
{
    public class UpdatePortAuthorityFormDto
    {
        public string NearestSimilarCommodityTersusCompany { get; set; }
        public decimal? NearestSimilarCommodityTersusDistance { get; set; }

        // Terminal khusus untuk melayani kepentingan umum terdekat
        public string NearestPublicInterestTersusCompany { get; set; }
        public decimal? NearestPublicInterestTersusDistance { get; set; }

        public string NearestSimilarCommodityTuksCompany { get; set; }
        public decimal? NearestSimilarCommodityTuksDistance { get; set; }

        // Terminal khusus untuk melayani kepentingan umum terdekat
        public string NearestPublicInterestTuksCompany { get; set; }
        public decimal? NearestPublicInterestTuksDistance { get; set; }
    }
}
