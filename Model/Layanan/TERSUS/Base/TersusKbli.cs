using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Base
{
    public class TersusKbli : BaseEntity<long>
    {
        [ForeignKey(nameof(FkTersusId))]
        public Tersus Tersus { get; set; }
        public long FkTersusId { get; set; }

        [ForeignKey(nameof(FkKbliId))]
        public Kbli Kbli { get; set; }
        public string FkKbliId { get; set; }
    }
}
