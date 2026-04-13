using Model.Common;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPengoperasian
{
    public class BeritaAcaraPerpanjanganPengoperasianTersusDocument : BaseEntity<long>, ILayananDocument
    {
        public string Number { get; set; }
        public DateTime? Date { get; set; }
        public DateTime? ExpiredDate { get; set; }
        public bool? IsLifetime { get; set; }
        public string Issuer { get; set; }
        public string Description { get; set; }
        public BeritaAcaraPerpanjanganPengoperasianTersusDocumentType Type { get; set; }

        [ForeignKey(nameof(FkEntityId))]
        public BeritaAcaraPerpanjanganPengoperasianTersus Entity { get; set; }
        public long FkEntityId { get; set; }

        [ForeignKey(nameof(FkUploadId))]
        public Upload Upload { get; set; }
        public long FkUploadId { get; set; }
    }
}
