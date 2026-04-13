using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.PemanfaatanGarisPantai
{
    public class PemanfaatanGarisPantaiDock : BaseEntity<long>
    {
        [ForeignKey(nameof(FkEntityId))]
        public PemanfaatanGarisPantai PemanfaatanGarisPantai { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkDockId))]
        public Dock Dock { get; set; }
        public long FkDockId { get; set; }
    }
}
