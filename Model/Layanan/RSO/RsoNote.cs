using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.RSO
{
        public class RsoNote : BaseEntity<long>,
                     ILayananNote<Rso, long, RsoStatus>
        {
                public string Note { get; set; }
                public string Author { get; set; }
                public RsoStatus Status { get; set; }
                public bool IsPublic { get; set; }
                public bool IsAction { get; set; }

                [ForeignKey(nameof(FkEntityId))]
                public Rso Entity { get; set; }
                public long FkEntityId { get; set; }
        }
}
