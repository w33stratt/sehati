using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Base
{
    public class TuksDock : BaseEntity<long>
    {
        [ForeignKey(nameof(FkTuksId))]
        public Tuks Tuks { get; set; }
        public long FkTuksId { get; set; }

        [ForeignKey(nameof(FkDockId))]
        public Dock Dock { get; set; }
        public long FkDockId { get; set; }
    }
}
