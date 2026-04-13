using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Base
{
    public class TuksKbli : BaseEntity<long>
    {
        [ForeignKey(nameof(FkTuksId))]
        public Tuks Tuks { get; set; }
        public long FkTuksId { get; set; }

        [ForeignKey(nameof(FkKbliId))]
        public Kbli Kbli { get; set; }
        public string FkKbliId { get; set; }
    }
}
