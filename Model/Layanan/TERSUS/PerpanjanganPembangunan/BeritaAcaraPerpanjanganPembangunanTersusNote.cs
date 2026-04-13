using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPembangunan
{
    public class BeritaAcaraPerpanjanganPembangunanTersusNote : BaseEntity<long>,
                 ILayananNote<BeritaAcaraPerpanjanganPembangunanTersus, long, BeritaAcaraPerpanjanganPembangunanTersusStatus>
    {
        public string Note { get; set; }
        public string Author { get; set; }
        public BeritaAcaraPerpanjanganPembangunanTersusStatus Status { get; set; }
        public bool IsPublic { get; set; }
        public bool IsAction { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPerpanjanganPembangunanTersus Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
