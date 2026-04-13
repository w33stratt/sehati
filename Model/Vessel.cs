using MicrovacWebCore.Helpers;
using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model
{
    public class Vessel : BaseEntity<string>
    {
        public string Name { get; set; }
        public decimal GrossTonnage { get; set; }
        public decimal Length { get; set; }
        public string Flag { get; set; }
        public string CallSign { get; set; }
        public int ConstructionYear { get; set; }

        [ForeignKey(nameof(FkCompanyId))]
        public Company Company { get; set; }
        public string FkCompanyId { get; set; }
    }
}