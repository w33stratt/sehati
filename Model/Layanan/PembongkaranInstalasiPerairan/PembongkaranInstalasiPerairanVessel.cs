using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.PembongkaranInstalasiPerairan
{
    public class PembongkaranInstalasiPerairanVessel : BaseEntity<long>
    {
        public string Name { get; set; }
        public string DjplVesselId { get; set; }
        public string RegistrationNumber { get; set; }
        public string OwnerName { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public PembongkaranInstalasiPerairan Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
