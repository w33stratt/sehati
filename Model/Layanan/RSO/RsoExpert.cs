using Model.Common;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.RSO
{
    public class RsoExpert : BaseEntity<long>
    {
        public RsoExpertTypes Type { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public Rso Entity { get; set; }
        public long FkEntityId { get; set; }
        public List<RsoExpertDocument> Documents { get; set; } = [];

    }
}
