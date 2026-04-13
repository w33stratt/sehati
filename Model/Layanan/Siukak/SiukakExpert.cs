using Model.Common;
using Model.Layanan.RSO;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.Siukak
{
    public class SiukakExpert : BaseEntity<long>
    {
        public string Code { get; set; }
        public SiukakExpertTypes Type { get; set; }
        public string LastCertificateNumber { get; set; }
        public string CertificateName { get; set; }
        public string Name { get; set; }
        public string Position { get; set; }

        [ForeignKey(nameof(FkDocumentId))]
        public Upload Document { get; set; }
        public long FkDocumentId { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public Siukak Entity { get; set; }
        public long FkEntityId { get; set; }
    }
}
