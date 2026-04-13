using System;
using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;

namespace Model.Layanan.PembongkaranInstalasiPerairan;

public class PembongkaranInstalasiPerairanDocument : BaseEntity<long>, ILayananDocument
{
    public string Number { get; set; }
    public DateTime? Date { get; set; } //tanggal terbit dokumen
    public DateTime? ExpiredDate { get; set; } //tanggal expired dokumen
    public bool? IsLifetime { get; set; }
    public string Issuer { get; set; } //penerbit dokumen
    public string Description { get; set; }
    public PembongkaranInstalasiPerairanDocumentType Type { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public PembongkaranInstalasiPerairan Entity { get; set; }
    public long FkEntityId { get; set; }

    [ForeignKey(nameof(FkUploadId))]
    public Upload Upload { get; set; }
    public long FkUploadId { get; set; }
}
