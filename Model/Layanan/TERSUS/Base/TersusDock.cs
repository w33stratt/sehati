using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Base
{
    public class TersusDock : BaseEntity<long>
    {
        [ForeignKey(nameof(FkTersusId))]
        public Tersus Tersus { get; set; }
        public long FkTersusId { get; set; }

        [ForeignKey(nameof(FkDockId))]
        public Dock Dock { get; set; }
        public long FkDockId { get; set; }
    }
}
