using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.PemanfaatanGarisPantai
{
        public class PemanfaatanGarisPantaiNote : BaseEntity<long>,
                     ILayananNote<PemanfaatanGarisPantai, long, PemanfaatanGarisPantaiStatus>
        {
                public string Note { get; set; }
                public string Author { get; set; }
                public PemanfaatanGarisPantaiStatus Status { get; set; }
                public bool IsPublic { get; set; }
                public bool IsAction { get; set; }

                [ForeignKey(nameof(FkEntityId))]
                public PemanfaatanGarisPantai Entity { get; set; }
                public long FkEntityId { get; set; }
        }
}
