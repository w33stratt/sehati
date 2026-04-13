using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.Siukak
{
    public class SiukakNote : BaseEntity<long>,
         ILayananNote<Siukak, long, SiukakStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public SiukakStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public Siukak Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}